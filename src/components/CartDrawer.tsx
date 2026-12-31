import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { STORE_CONFIG } from "../config/store";
import { getProductById, PRODUCTS } from "../data/products";
import type {
  CartItem,
  CheckoutForm,
  OrderRecord,
  OrderRecordItem,
  Product,
} from "../types/store";
import {
  calculateUnitPrice,
  formatPrice,
  formatSelectedOptions,
  resolveProductImage,
} from "../utils/format";
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  generateOrderRef,
  getTennisScore,
} from "../utils/whatsapp";

type DrawerStep = "bag" | "confirmed";

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  savedCustomer: CheckoutForm;
  onSaveCustomer: (form: CheckoutForm) => void;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onQuickAddProduct: (product: Product) => void;
  onOrderConfirmed: (order: OrderRecord) => void;
  onNotify: (message: string) => void;
}

export function CartDrawer({
  isOpen,
  cart,
  savedCustomer,
  onSaveCustomer,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onQuickAddProduct,
  onOrderConfirmed,
  onNotify,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>("bag");
  const [form, setForm] = useState<CheckoutForm>({
    customerName: savedCustomer?.customerName ?? "",
    notes: savedCustomer?.notes ?? "",
  });
  const [showPreview, setShowPreview] = useState(false);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    setForm({
      customerName: savedCustomer?.customerName ?? "",
      notes: savedCustomer?.notes ?? "",
    });
  }, [savedCustomer]);

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep("bag");
      setShowPreview(false);
    }, 220);
  };

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const detailedItems = useMemo(() => {
    return cart
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        const unitPrice = calculateUnitPrice(product, item.selectedOptions);
        const variantLabel = formatSelectedOptions(
          product,
          item.selectedOptions,
        );
        return {
          ...item,
          product,
          unitPrice,
          variantLabel,
          lineTotal: Math.round(unitPrice * item.quantity * 100) / 100,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [cart]);

  const total = useMemo(
    () =>
      Math.round(
        detailedItems.reduce((sum, item) => sum + item.lineTotal, 0) * 100,
      ) / 100,
    [detailedItems],
  );

  const totalUnits = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.quantity, 0),
    [detailedItems],
  );

  const score = getTennisScore(totalUnits);

  const crossSellProducts = useMemo(() => {
    const inCartIds = new Set(cart.map((c) => c.productId));
    const priorityOrder = [
      "grip-wilson",
      "dampener-head",
      "pelotas-penn-championship",
      "protector-cinta",
      "munequeras-head",
    ];
    return priorityOrder
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p) && !inCartIds.has(p!.id))
      .slice(0, 2);
  }, [cart]);

  const previewItems: OrderRecordItem[] = useMemo(
    () =>
      detailedItems.map((item) => ({
        productId: item.productId,
        name: item.product.name,
        variantLabel: item.variantLabel,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        lineTotal: item.lineTotal,
      })),
    [detailedItems],
  );

  const previewMessage = useMemo(
    () =>
      buildOrderMessage({
        ref: "TH-VISTA",
        items: previewItems,
        total,
        form,
      }),
    [previewItems, total, form],
  );

  const handleSendWhatsApp = () => {
    const ref = generateOrderRef();
    const message = buildOrderMessage({
      ref,
      items: previewItems,
      total,
      form,
    });

    const record: OrderRecord = {
      ref,
      createdAt: new Date().toISOString(),
      items: previewItems,
      total,
      customerName: (form.customerName ?? "").trim(),
      notes: (form.notes ?? "").trim(),
      message,
    };

    onSaveCustomer({
      customerName: form.customerName ?? "",
      notes: "",
    });
    setLastOrder(record);
    setStep("confirmed");

    const waUrl = buildWhatsAppUrl(STORE_CONFIG.whatsappNumber, message);
    window.open(waUrl, "_blank", "noopener,noreferrer");
    onOrderConfirmed(record);
  };

  const handleCopyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onNotify("Resumen copiado al portapapeles");
    } catch {
      onNotify("No se pudo copiar automáticamente");
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex justify-end bg-arena/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Tu bolso de cancha en Tennis House"
      onClick={handleClose}
    >
      <div
        className="animate-drawer-right flex h-full w-full max-w-md flex-col border-l-2 border-volt/40 bg-concrete shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Night-Session Stadium Header */}
        <div className="flex items-center justify-between border-b-2 border-volt/35 bg-arena px-5 py-4 text-white">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display text-2xl font-black uppercase italic leading-none tracking-wide text-white">
                {step === "confirmed" ? "PEDIDO EN CANCHA" : "TU BOLSO"}
              </h2>
              {step === "bag" && totalUnits > 0 && (
                <span className="rounded bg-volt px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-arena tabular-nums">
                  PTS {score.points}
                </span>
              )}
            </div>
            {step === "bag" && (
              <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-wider text-white/60">
                {totalUnits > 0
                  ? `${totalUnits} ${totalUnits === 1 ? "ARTÍCULO" : "ARTÍCULOS"} · CIERRE 100% POR WHATSAPP`
                  : "SELECCIONA TU EQUIPAMIENTO"}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-volt transition-colors hover:border-volt"
            aria-label="Cerrar bolso"
          >
            <X className="h-4 w-4 stroke-[2.5]" />
          </button>
        </div>

        {/* Body */}
        {step === "confirmed" && lastOrder ? (
          <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-arena bg-volt text-arena shadow-[4px_4px_0px_#07140E]">
              <CheckCircle2 className="h-9 w-9 stroke-[2.2]" />
            </div>
            <p className="mt-5 rounded bg-arena px-2.5 py-1 font-mono text-xs font-extrabold uppercase tracking-[0.18em] text-volt">
              REF // {lastOrder.ref}
            </p>
            <h3 className="mt-3 font-display text-4xl font-black uppercase italic leading-none text-ink">
              ¡MATCH POINT!
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
              Abrimos WhatsApp con tu pedido por{" "}
              <strong className="font-mono font-extrabold text-ink tabular-nums">
                {formatPrice(lastOrder.total)}
              </strong>{" "}
              para coordinar entrega y pago directamente contigo.
            </p>

            <div className="mt-6 w-full space-y-2.5">
              <a
                href={buildWhatsAppUrl(
                  STORE_CONFIG.whatsappNumber,
                  lastOrder.message,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-lg border-2 border-arena bg-volt font-display text-lg font-black uppercase tracking-wider text-arena shadow-[3px_3px_0px_#07140E] transition-all hover:bg-volt-hover"
              >
                <ExternalLink className="h-4 w-4 stroke-[2.5]" />
                <span>Abrir WhatsApp de nuevo</span>
              </a>

              <button
                type="button"
                onClick={() => handleCopyText(lastOrder.message)}
                className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-ink/20 bg-surface font-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-ink"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copiar resumen del pedido</span>
              </button>

              <button
                type="button"
                onClick={handleClose}
                className="mt-2 h-10 w-full cursor-pointer font-mono text-xs font-bold uppercase tracking-wider text-muted transition-colors hover:text-ink"
              >
                Volver a la tienda
              </button>
            </div>
          </div>
        ) : detailedItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-ink/15 bg-surface text-court">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h3 className="mt-4 font-display text-3xl font-black uppercase italic text-ink">
              BOLSO VACÍO (00 - 00)
            </h3>
            <p className="mt-1.5 max-w-[260px] text-xs leading-relaxed text-muted">
              Suma grips, antivibradores, pelotas Penn o tu raqueta y envía el
              pedido directo a nuestro WhatsApp en un toque.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 cursor-pointer rounded-lg border-2 border-arena bg-volt px-6 py-3 font-display text-base font-black uppercase tracking-wider text-arena shadow-[3px_3px_0px_#07140E] transition-all hover:bg-volt-hover"
            >
              Ver equipamiento
            </button>
          </div>
        ) : (
          <>
            {/* Scrollable Gear List + Optional Note */}
            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:px-5">
              {/* Items */}
              <ul className="space-y-2.5">
                {detailedItems.map((item) => {
                  const thumb = resolveProductImage(
                    item.product,
                    item.selectedOptions,
                  );
                  return (
                    <li
                      key={item.key}
                      className="flex gap-3 rounded-xl border-2 border-ink/15 bg-surface p-3"
                    >
                      <img
                        src={thumb.src}
                        alt={item.product.name}
                        className={`h-20 w-16 shrink-0 rounded-lg ${
                          thumb.fit === "contain"
                            ? "border border-ink/10 bg-white object-contain p-1"
                            : "bg-studio object-cover"
                        }`}
                      />
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h4 className="truncate font-display text-xl font-black uppercase leading-none text-ink">
                              {item.product.name}
                            </h4>
                            {item.variantLabel && (
                              <span className="mt-1 inline-block rounded bg-concrete px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-court">
                                {item.variantLabel}
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            className="shrink-0 cursor-pointer rounded-md p-1 text-subtle transition-colors hover:bg-clay-soft hover:text-clay"
                            aria-label={`Quitar ${item.product.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="inline-flex h-7 items-center rounded-md border-2 border-ink/20 bg-concrete">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              className="flex h-full w-7 cursor-pointer items-center justify-center text-ink hover:text-court"
                              aria-label="Reducir cantidad"
                            >
                              <Minus className="h-3 w-3 stroke-[2.5]" />
                            </button>
                            <span className="min-w-5 text-center font-mono text-xs font-extrabold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              className="flex h-full w-7 cursor-pointer items-center justify-center text-ink hover:text-court"
                              aria-label="Aumentar cantidad"
                            >
                              <Plus className="h-3 w-3 stroke-[2.5]" />
                            </button>
                          </div>

                          <span className="font-mono text-sm font-extrabold text-ink tabular-nums">
                            {formatPrice(item.lineTotal)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Smart Cross-Sell */}
              {crossSellProducts.length > 0 && (
                <div className="rounded-xl border-2 border-ink/10 bg-surface/70 p-3">
                  <p className="mb-2 font-mono text-[10px] font-extrabold uppercase tracking-[0.16em] text-court">
                    // Completa tu set
                  </p>
                  <div className="space-y-2">
                    {crossSellProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center gap-2.5 rounded-lg border border-ink/10 bg-surface p-2"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className={`h-11 w-10 shrink-0 rounded-md ${
                            product.imageFit === "contain"
                              ? "border border-ink/10 bg-white object-contain p-0.5"
                              : "bg-studio object-cover"
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-base font-extrabold uppercase leading-none text-ink">
                            {product.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] font-bold text-muted tabular-nums">
                            {formatPrice(product.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onQuickAddProduct(product)}
                          className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-md bg-arena px-2.5 font-display text-xs font-extrabold uppercase tracking-wider text-volt transition-colors hover:bg-volt hover:text-arena"
                        >
                          <Plus className="h-3 w-3 stroke-[2.5]" />
                          <span>Sumar</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Compact Optional Name & Note for WhatsApp */}
              <div className="space-y-2.5 rounded-xl border-2 border-ink/12 bg-surface p-3.5">
                <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-subtle">
                  Datos opcionales para el mensaje
                </p>
                <input
                  type="text"
                  value={form.customerName}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      customerName: e.target.value,
                    }))
                  }
                  placeholder="Tu nombre (opcional)"
                  className="h-10 w-full rounded-lg border border-ink/20 bg-concrete/60 px-3 text-xs font-medium text-ink placeholder:text-subtle focus:border-ink focus:bg-white focus:outline-none"
                />
                <input
                  type="text"
                  value={form.notes}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      notes: e.target.value,
                    }))
                  }
                  placeholder="Nota opcional (ej: diseño de antivibrador o consulta)"
                  className="h-10 w-full rounded-lg border border-ink/20 bg-concrete/60 px-3 text-xs font-medium text-ink placeholder:text-subtle focus:border-ink focus:bg-white focus:outline-none"
                />

                {/* Message Preview Accordion */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setShowPreview((p) => !p)}
                    className="flex w-full cursor-pointer items-center justify-between font-mono text-[11px] font-bold text-court hover:underline"
                  >
                    <span>Ver mensaje que se enviará a WhatsApp</span>
                    {showPreview ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </button>
                  {showPreview && (
                    <pre className="mt-2 whitespace-pre-wrap rounded-lg border border-ink/10 bg-concrete p-3 font-sans text-[11px] leading-relaxed text-ink">
                      {previewMessage}
                    </pre>
                  )}
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Checkout Footer — Zero Shipping Steps */}
            <div className="pb-safe space-y-2.5 border-t-2 border-arena bg-arena px-5 py-4 text-white">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
                    Total del bolso
                  </span>
                  <p className="text-[11px] text-white/70">
                    Coordinamos pago y entrega directo en WhatsApp
                  </p>
                </div>
                <span className="font-mono text-2xl font-extrabold text-volt tabular-nums">
                  {formatPrice(total)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-volt font-display text-xl font-black uppercase tracking-wider text-arena shadow-[0_0_24px_rgba(212,255,0,0.25)] transition-all hover:bg-volt-hover active:translate-y-px"
              >
                <svg
                  className="h-4 w-4 shrink-0 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42Zm-8.46 18.33h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.9 9.88Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                </svg>
                <span>Pedir ahora por WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => handleCopyText(previewMessage)}
                className="flex h-8 w-full cursor-pointer items-center justify-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white/65 transition-colors hover:text-volt"
              >
                <Copy className="h-3 w-3" />
                <span>Copiar resumen</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
