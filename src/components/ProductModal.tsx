import {
  Check,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Share2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { STORE_CONFIG } from "../config/store";
import { getCategoryLabel } from "../data/products";
import type { Product } from "../types/store";
import {
  calculateUnitPrice,
  formatPrice,
  formatSelectedOptions,
  getDefaultOptions,
} from "../utils/format";
import { buildProductInquiryUrl } from "../utils/whatsapp";

interface ProductModalProps {
  product: Product | null;
  isFavorite: boolean;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    selectedOptions: Record<string, string>,
    quantity: number,
  ) => void;
  onToggleFavorite: (productId: string) => void;
  onShareProduct: (product: Product) => void;
}

export function ProductModal({
  product,
  isFavorite,
  onClose,
  onAddToCart,
  onToggleFavorite,
  onShareProduct,
}: ProductModalProps) {
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >({});
  const [quantity, setQuantity] = useState(1);
  const [previewImage, setPreviewImage] = useState<{
    src: string;
    fit: "cover" | "contain";
  } | null>(null);

  const galleryImages = useMemo(() => {
    if (!product) return [];
    const items: Array<{
      id: string;
      label: string;
      src: string;
      fit: "cover" | "contain";
      groupId?: string;
      choiceId?: string;
    }> = [
      {
        id: "main",
        label: "Vista principal",
        src: product.image,
        fit: product.imageFit ?? "cover",
      },
    ];
    const seen = new Set<string>([product.image]);
    if (product.gallery) {
      product.gallery.forEach((src, idx) => {
        if (src && !seen.has(src)) {
          seen.add(src);
          items.push({
            id: `gallery-${idx}`,
            label: `Foto ${idx + 2}`,
            src,
            fit: product.imageFit ?? "cover",
          });
        }
      });
    }
    for (const group of product.optionGroups) {
      for (const choice of group.choices) {
        if (choice.image && !seen.has(choice.image)) {
          seen.add(choice.image);
          items.push({
            id: `${group.id}-${choice.id}`,
            label: choice.label,
            src: choice.image,
            fit: choice.imageFit ?? product.imageFit ?? "cover",
            groupId: group.id,
            choiceId: choice.id,
          });
        }
      }
    }
    return items;
  }, [product]);

  useEffect(() => {
    if (product) {
      setSelectedOptions(getDefaultOptions(product));
      setQuantity(1);
      setPreviewImage({
        src: product.image,
        fit: product.imageFit ?? "cover",
      });
    } else {
      setPreviewImage(null);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const unitPrice = calculateUnitPrice(product, selectedOptions);
  const totalPrice = unitPrice * quantity;
  const optionsLabel = formatSelectedOptions(product, selectedOptions);
  const inquiryUrl = buildProductInquiryUrl(
    STORE_CONFIG.whatsappNumber,
    product,
    optionsLabel,
  );

  const activeImage = previewImage ?? {
    src: product.image,
    fit: product.imageFit ?? "cover",
  };
  const isContain = activeImage.fit === "contain";

  const handleConfirmAdd = () => {
    onAddToCart(product, selectedOptions, quantity);
    onClose();
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-ink/45 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-sheet-responsive relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border border-border bg-surface shadow-2xl sm:max-h-[88vh] sm:rounded-3xl md:grid md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Floating Controls */}
        <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onShareProduct(product)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/90 text-muted backdrop-blur-xs transition-colors hover:bg-surface hover:text-ink"
            aria-label="Copiar enlace del producto"
            title="Compartir producto"
          >
            <Share2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onToggleFavorite(product.id)}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border bg-surface/90 backdrop-blur-xs transition-colors hover:bg-surface ${
              isFavorite
                ? "border-clay/25 text-clay"
                : "border-border text-muted hover:text-ink"
            }`}
            aria-label={
              isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"
            }
          >
            <Heart className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-surface/90 text-ink backdrop-blur-xs transition-colors hover:bg-stone"
            aria-label="Cerrar detalle de producto"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Image Column */}
        <div
          className={`relative max-h-[38vh] shrink-0 overflow-hidden md:col-span-6 md:max-h-none ${
            isContain ? "bg-white" : "bg-studio"
          }`}
        >
          <img
            src={activeImage.src}
            alt={product.name}
            className={`h-full w-full md:aspect-[4/5] ${
              isContain ? "object-contain p-5 pb-16 sm:pb-20" : "object-cover"
            }`}
          />
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full border border-border bg-surface/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-ink backdrop-blur-xs">
              {product.badge}
            </span>
          )}
          {galleryImages.length > 1 && (
            <div className="no-scrollbar absolute bottom-3 left-0 right-0 flex items-center justify-start gap-2 overflow-x-auto px-3 sm:justify-center">
              {galleryImages.map((imgItem) => {
                const isActive = activeImage.src === imgItem.src;
                return (
                  <button
                    key={imgItem.id}
                    type="button"
                    onClick={() => {
                      setPreviewImage({ src: imgItem.src, fit: imgItem.fit });
                      if (imgItem.groupId && imgItem.choiceId) {
                        setSelectedOptions((prev) => ({
                          ...prev,
                          [imgItem.groupId!]: imgItem.choiceId!,
                        }));
                      }
                    }}
                    title={imgItem.label}
                    aria-label={imgItem.label}
                    aria-pressed={isActive}
                    className={`h-11 w-11 shrink-0 cursor-pointer overflow-hidden rounded-xl border bg-white transition-all sm:h-12 sm:w-12 ${
                      isActive
                        ? "border-court ring-2 ring-court/30"
                        : "border-border/80 opacity-80 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={imgItem.src}
                      alt={imgItem.label}
                      className={`h-full w-full ${
                        imgItem.fit === "contain"
                          ? "object-contain p-1"
                          : "object-cover"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Info Column */}
        <div className="flex flex-1 flex-col overflow-y-auto md:col-span-6">
          <div className="flex-1 space-y-5 p-5 sm:p-6">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-court">
                {getCategoryLabel(product.category)}
              </span>
              <h2
                id="product-modal-title"
                className="mt-1 font-serif text-3xl font-semibold leading-tight text-ink"
              >
                {product.name}
              </h2>
              <div className="mt-2.5 flex items-baseline gap-2.5">
                <span className="font-mono text-xl font-semibold text-ink tabular-nums">
                  {formatPrice(unitPrice)}
                </span>
                {product.compareAtPrice && (
                  <span className="font-mono text-sm text-subtle line-through tabular-nums">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
                <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-court-soft px-2.5 py-0.5 text-[11px] font-medium text-court">
                  <Check className="h-3 w-3" />
                  Disponible
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-muted">
              {product.description}
            </p>

            {/* Variant Pickers */}
            {product.optionGroups.length > 0 && (
              <div className="space-y-4 border-t border-border pt-4">
                {product.optionGroups.map((group) => {
                  const selectedId = selectedOptions[group.id];
                  const selectedChoice = group.choices.find(
                    (c) => c.id === selectedId,
                  );

                  return (
                    <div key={group.id}>
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="font-semibold text-ink">
                          {group.name}
                        </span>
                        {selectedChoice && (
                          <span className="text-muted">
                            {selectedChoice.label}
                          </span>
                        )}
                      </div>

                      {group.type === "swatch" ? (
                        <div className="flex flex-wrap items-center gap-2.5">
                          {group.choices.map((choice) => {
                            const active = selectedId === choice.id;
                            return (
                              <button
                                key={choice.id}
                                type="button"
                                onClick={() => {
                                  setSelectedOptions((prev) => ({
                                    ...prev,
                                    [group.id]: choice.id,
                                  }));
                                  if (choice.image) {
                                    setPreviewImage({
                                      src: choice.image,
                                      fit:
                                        choice.imageFit ??
                                        product.imageFit ??
                                        "cover",
                                    });
                                  }
                                }}
                                title={choice.label}
                                aria-label={choice.label}
                                aria-pressed={active}
                                className={`flex h-9 cursor-pointer items-center gap-2 rounded-full border pl-1.5 pr-3 text-xs font-medium transition-all ${
                                  active
                                    ? "border-court bg-court-soft text-court ring-1 ring-court"
                                    : "border-border bg-chalk text-ink hover:border-border-strong"
                                }`}
                              >
                                <span
                                  className="h-5 w-5 rounded-full border border-black/15"
                                  style={{
                                    backgroundColor: choice.hex ?? "#E5E2DC",
                                  }}
                                />
                                <span>{choice.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {group.choices.map((choice) => {
                            const active = selectedId === choice.id;
                            return (
                              <button
                                key={choice.id}
                                type="button"
                                onClick={() => {
                                  setSelectedOptions((prev) => ({
                                    ...prev,
                                    [group.id]: choice.id,
                                  }));
                                  if (choice.image) {
                                    setPreviewImage({
                                      src: choice.image,
                                      fit:
                                        choice.imageFit ??
                                        product.imageFit ??
                                        "cover",
                                    });
                                  }
                                }}
                                aria-pressed={active}
                                className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
                                  active
                                    ? "border-court bg-court text-chalk"
                                    : "border-border bg-chalk text-ink hover:border-border-strong hover:bg-stone"
                                }`}
                              >
                                <span>{choice.label}</span>
                                {choice.priceDelta ? (
                                  <span
                                    className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                                      active ? "text-volt" : "text-muted"
                                    }`}
                                  >
                                    +{formatPrice(choice.priceDelta)}
                                  </span>
                                ) : null}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Specifications */}
            {product.specs.length > 0 && (
              <div className="border-t border-border pt-4">
                <h3 className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-subtle">
                  Especificaciones
                </h3>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {product.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-xl border border-border/80 bg-chalk px-3 py-2"
                    >
                      <dt className="text-[10px] font-medium uppercase tracking-[0.1em] text-subtle">
                        {spec.label}
                      </dt>
                      <dd className="mt-0.5 text-xs font-medium text-ink">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>

          {/* Sticky Bottom Actions */}
          <div className="pb-safe shrink-0 space-y-2.5 border-t border-border bg-surface p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-full border border-border bg-chalk">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-full w-10 cursor-pointer items-center justify-center text-ink transition-colors hover:text-court"
                  aria-label="Disminuir cantidad"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-7 text-center font-mono text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-full w-10 cursor-pointer items-center justify-center text-ink transition-colors hover:text-court"
                  aria-label="Aumentar cantidad"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirmAdd}
                className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-court px-5 text-sm font-semibold text-chalk transition-colors hover:bg-court-hover"
              >
                <span>Agregar al carrito</span>
                <span className="font-mono text-xs text-volt tabular-nums">
                  {formatPrice(totalPrice)}
                </span>
              </button>
            </div>

            <a
              href={inquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-border bg-chalk text-xs font-medium text-ink transition-colors hover:border-court/40 hover:bg-court-soft hover:text-court"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>¿Tienes dudas? Consultar por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
