import {
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Share2,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  const [activeIndex, setActiveIndex] = useState(0);

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const programmaticScrollRef = useRef(false);
  const programmaticTimerRef = useRef<number | null>(null);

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
      setActiveIndex(0);
      if (carouselRef.current) {
        carouselRef.current.scrollLeft = 0;
      }
    }
    return () => {
      if (programmaticTimerRef.current !== null) {
        window.clearTimeout(programmaticTimerRef.current);
      }
    };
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

  useEffect(() => {
    const btn = thumbRefs.current[activeIndex];
    if (btn) {
      btn.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeIndex]);

  const scrollToSlide = useCallback(
    (index: number, syncOption = true) => {
      const clamped = Math.max(0, Math.min(index, galleryImages.length - 1));
      setActiveIndex(clamped);

      const target = galleryImages[clamped];
      if (syncOption && target?.groupId && target?.choiceId) {
        setSelectedOptions((prev) => ({
          ...prev,
          [target.groupId!]: target.choiceId!,
        }));
      }

      const track = carouselRef.current;
      if (!track) return;

      programmaticScrollRef.current = true;
      if (programmaticTimerRef.current !== null) {
        window.clearTimeout(programmaticTimerRef.current);
      }
      track.scrollTo({
        left: clamped * track.clientWidth,
        behavior: "smooth",
      });
      programmaticTimerRef.current = window.setTimeout(() => {
        programmaticScrollRef.current = false;
        programmaticTimerRef.current = null;
      }, 420);
    },
    [galleryImages],
  );

  const handleCarouselScroll = useCallback(() => {
    const track = carouselRef.current;
    if (!track || track.clientWidth === 0) return;
    const idx = Math.round(track.scrollLeft / track.clientWidth);
    if (idx >= 0 && idx < galleryImages.length && idx !== activeIndex) {
      setActiveIndex(idx);
      if (!programmaticScrollRef.current) {
        const slide = galleryImages[idx];
        if (slide?.groupId && slide?.choiceId) {
          setSelectedOptions((prev) => ({
            ...prev,
            [slide.groupId!]: slide.choiceId!,
          }));
        }
      }
    }
  }, [activeIndex, galleryImages]);

  if (!product) return null;

  const unitPrice = calculateUnitPrice(product, selectedOptions);
  const totalPrice = unitPrice * quantity;
  const optionsLabel = formatSelectedOptions(product, selectedOptions);
  const inquiryUrl = buildProductInquiryUrl(
    STORE_CONFIG.whatsappNumber,
    product,
    optionsLabel,
  );

  const handleConfirmAdd = () => {
    onAddToCart(product, selectedOptions, quantity);
    onClose();
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-arena/75 p-0 backdrop-blur-xs sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-sheet-responsive relative flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl border-2 border-arena bg-surface shadow-2xl sm:rounded-2xl md:h-[82dvh] md:max-h-[700px]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Floating Controls */}
        <div className="absolute right-3 top-3 z-30 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onShareProduct(product)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border-2 border-ink/15 bg-white/95 text-ink shadow-sm transition-colors hover:border-ink"
            aria-label="Copiar enlace del producto"
            title="Compartir producto"
          >
            <Share2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onToggleFavorite(product.id)}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border-2 shadow-sm transition-colors ${
              isFavorite
                ? "border-clay bg-clay text-white"
                : "border-ink/15 bg-white/95 text-ink hover:border-ink"
            }`}
            aria-label={isFavorite ? "Quitar de guardados" : "Guardar"}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border-2 border-arena bg-arena text-volt shadow-sm transition-colors hover:bg-court"
            aria-label="Cerrar ficha"
          >
            <X className="h-4 w-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Unified Mobile Scroll / Desktop 2-Column Split */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto md:grid md:grid-cols-12 md:grid-rows-1 md:overflow-hidden">
          {/* Left Column: Native Touch-Swipe Image Carousel */}
          <div className="flex shrink-0 flex-col border-b border-ink/10 bg-white md:col-span-6 md:h-full md:min-h-0 md:border-b-0 md:border-r-2">
            <div className="relative w-full md:flex md:min-h-0 md:flex-1 md:flex-col">
              {/* Swipeable Snap Track */}
              <div
                ref={carouselRef}
                onScroll={handleCarouselScroll}
                className="no-scrollbar flex w-full snap-x snap-mandatory overflow-x-auto md:h-full md:min-h-0 md:flex-1"
              >
                {galleryImages.map((slide) => {
                  const slideContain = slide.fit === "contain";
                  return (
                    <div
                      key={slide.id}
                      className="w-full shrink-0 snap-center snap-always md:h-full"
                    >
                      {slideContain ? (
                        <div className="flex aspect-[4/3] h-full w-full items-center justify-center bg-white px-6 pb-4 pt-13 sm:aspect-square md:aspect-auto md:p-8">
                          <img
                            src={slide.src}
                            alt={`${product.name} — ${slide.label}`}
                            draggable={false}
                            className="h-full w-full select-none object-contain"
                          />
                        </div>
                      ) : (
                        <div className="w-full bg-studio md:h-full md:overflow-hidden">
                          <img
                            src={slide.src}
                            alt={`${product.name} — ${slide.label}`}
                            draggable={false}
                            className="block h-auto w-full select-none md:h-full md:object-cover"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Top-left Product Badge */}
              {product.badge && (
                <span className="pointer-events-none absolute left-3.5 top-3.5 z-20 rounded bg-arena px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-volt shadow-xs">
                  {product.badge}
                </span>
              )}

              {/* Slide Counter Pill + Desktop Arrows when multiple photos */}
              {galleryImages.length > 1 && (
                <>
                  <span className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-md bg-arena/85 px-2.5 py-1 font-mono text-[10px] font-extrabold tracking-wider text-volt shadow-sm backdrop-blur-xs tabular-nums">
                    {activeIndex + 1} / {galleryImages.length}
                  </span>

                  {activeIndex > 0 && (
                    <button
                      type="button"
                      onClick={() => scrollToSlide(activeIndex - 1)}
                      aria-label="Foto anterior"
                      className="absolute left-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-arena bg-white/95 text-arena shadow-md transition-transform hover:scale-105 md:flex"
                    >
                      <ChevronLeft className="h-4 w-4 stroke-[2.5]" />
                    </button>
                  )}

                  {activeIndex < galleryImages.length - 1 && (
                    <button
                      type="button"
                      onClick={() => scrollToSlide(activeIndex + 1)}
                      aria-label="Siguiente foto"
                      className="absolute right-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border-2 border-arena bg-white/95 text-arena shadow-md transition-transform hover:scale-105 md:flex"
                    >
                      <ChevronRight className="h-4 w-4 stroke-[2.5]" />
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {galleryImages.length > 1 && (
              <div className="no-scrollbar shrink-0 overflow-x-auto border-t border-ink/10 bg-white px-4 py-2.5">
                <div className="mx-auto flex w-max items-center gap-2.5">
                  {galleryImages.map((imgItem, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <button
                        key={imgItem.id}
                        ref={(el) => {
                          thumbRefs.current[idx] = el;
                        }}
                        type="button"
                        onClick={() => scrollToSlide(idx)}
                        title={imgItem.label}
                        aria-label={imgItem.label}
                        aria-pressed={isActive}
                        className={`h-12 w-12 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 bg-white transition-all ${
                          isActive
                            ? "border-arena ring-2 ring-volt"
                            : "border-ink/15 opacity-75 hover:opacity-100"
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
              </div>
            )}
          </div>

          {/* Right Column: Info + Single-Line Sticky Bottom Actions */}
          <div className="flex flex-1 flex-col md:col-span-6 md:h-full md:min-h-0 md:overflow-hidden">
            <div className="flex-1 space-y-5 p-5 sm:p-6 md:overflow-y-auto">
              <div className="md:pr-32">
                <span className="font-mono text-[11px] font-extrabold uppercase tracking-[0.16em] text-court">
                  // {getCategoryLabel(product.category)}
                </span>

                <h2
                  id="product-modal-title"
                  className="mt-1.5 font-display text-3xl font-black uppercase leading-none tracking-wide text-ink sm:text-4xl"
                >
                  {product.name}
                </h2>

                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <span className="rounded-md bg-arena px-3 py-1 font-mono text-xl font-extrabold text-volt tabular-nums">
                    {formatPrice(unitPrice)}
                  </span>
                  {product.compareAtPrice && (
                    <span className="font-mono text-sm text-subtle line-through tabular-nums">
                      {formatPrice(product.compareAtPrice)}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 rounded bg-court-soft px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-court">
                    <Check className="h-3 w-3 stroke-[2.5]" />
                    Disponible
                  </span>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-muted">
                {product.description}
              </p>

              {/* Variant Pickers */}
              {product.optionGroups.length > 0 && (
                <div className="space-y-4 border-t-2 border-ink/10 pt-4">
                  {product.optionGroups.map((group) => {
                    const selectedId = selectedOptions[group.id];
                    const selectedChoice = group.choices.find(
                      (c) => c.id === selectedId,
                    );

                    return (
                      <div key={group.id}>
                        <div className="mb-2.5 flex items-center justify-between font-mono text-xs">
                          <span className="font-extrabold uppercase tracking-wider text-ink">
                            {group.name}
                          </span>
                          {selectedChoice && (
                            <span className="font-bold text-court">
                              {selectedChoice.label}
                            </span>
                          )}
                        </div>

                        {group.type === "swatch" ? (
                          <div className="flex flex-wrap items-center gap-2">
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
                                      const slideIdx = galleryImages.findIndex(
                                        (g) => g.src === choice.image,
                                      );
                                      if (slideIdx !== -1) {
                                        scrollToSlide(slideIdx, false);
                                      }
                                    }
                                  }}
                                  title={choice.label}
                                  aria-label={choice.label}
                                  aria-pressed={active}
                                  className={`flex h-9 cursor-pointer items-center gap-2 rounded-lg border-2 pl-2 pr-3 text-xs font-bold transition-all ${
                                    active
                                      ? "border-arena bg-arena text-white shadow-[2px_2px_0px_#D4FF00]"
                                      : "border-ink/15 bg-concrete text-ink hover:border-ink"
                                  }`}
                                >
                                  <span
                                    className="h-4 w-4 rounded-full border border-black/25"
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
                                      const slideIdx = galleryImages.findIndex(
                                        (g) => g.src === choice.image,
                                      );
                                      if (slideIdx !== -1) {
                                        scrollToSlide(slideIdx, false);
                                      }
                                    }
                                  }}
                                  aria-pressed={active}
                                  className={`cursor-pointer rounded-lg border-2 px-3 py-2 text-xs font-bold transition-all ${
                                    active
                                      ? "border-arena bg-arena text-volt"
                                      : "border-ink/15 bg-concrete text-ink hover:border-ink"
                                  }`}
                                >
                                  <span>{choice.label}</span>
                                  {choice.priceDelta ? (
                                    <span className="ml-1.5 font-mono text-[11px] tabular-nums">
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

              {/* Technical Specs Grid */}
              {product.specs.length > 0 && (
                <div className="border-t-2 border-ink/10 pt-4">
                  <h3 className="mb-2.5 font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-subtle">
                    Ficha Técnica
                  </h3>
                  <dl className="grid grid-cols-2 gap-2">
                    {product.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-lg border border-ink/10 bg-concrete/70 px-3 py-2"
                      >
                        <dt className="font-mono text-[9px] font-bold uppercase tracking-wider text-subtle">
                          {spec.label}
                        </dt>
                        <dd className="mt-0.5 text-xs font-bold text-ink">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>

            {/* Sticky Bottom Actions (Single-Line CTA on Mobile) */}
            <div className="pb-safe sticky bottom-0 z-20 shrink-0 space-y-2 border-t-2 border-ink/10 bg-surface p-3.5 sm:p-5">
              <div className="flex items-center gap-2">
                <div className="inline-flex h-12 shrink-0 items-center rounded-lg border-2 border-ink/20 bg-concrete">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-full w-9 cursor-pointer items-center justify-center text-ink transition-colors hover:text-court sm:w-10"
                    aria-label="Disminuir cantidad"
                  >
                    <Minus className="h-4 w-4 stroke-[2.5]" />
                  </button>
                  <span className="min-w-6 text-center font-mono text-sm font-extrabold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="flex h-full w-9 cursor-pointer items-center justify-center text-ink transition-colors hover:text-court sm:w-10"
                    aria-label="Aumentar cantidad"
                  >
                    <Plus className="h-4 w-4 stroke-[2.5]" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmAdd}
                  className="flex h-12 min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-volt px-3 font-display text-base font-black uppercase tracking-wider text-arena transition-all hover:bg-volt-hover sm:gap-2.5 sm:px-5 sm:text-lg"
                >
                  <span>Sumar al bolso</span>
                  <span className="rounded bg-arena px-2 py-0.5 font-mono text-xs font-extrabold text-volt tabular-nums">
                    {formatPrice(totalPrice)}
                  </span>
                </button>
              </div>

              <a
                href={inquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border-2 border-ink/15 bg-concrete font-mono text-[11px] font-bold uppercase tracking-wider text-ink transition-colors hover:border-arena hover:bg-arena hover:text-volt sm:text-xs"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                <span>Preguntar directo por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
