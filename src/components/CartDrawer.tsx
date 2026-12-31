import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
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
  PaymentMethod,
  Product,
  PromoCode,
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
} from "../utils/whatsapp";

type DrawerStep = "cart" | "checkout" | "confirmed";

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
  const [step, setStep] = useState<DrawerStep>("cart");
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [form, setForm] = useState<CheckoutForm>(savedCustomer);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [showPreview, setShowPreview] = useState(false);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    setForm(savedCustomer);
  }, [savedCustomer]);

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

  const subtotal = useMemo(
    () =>
      Math.round(
        detailedItems.reduce((sum, item) => sum + item.lineTotal, 0) * 100,
      ) / 100,
    [detailedItems],
  );

  const discount = useMemo(() => {
    if (!appliedPromo) return 0;
    if (appliedPromo.minSubtotal && subtotal < appliedPromo.minSubtotal)
      return 0;
    if (appliedPromo.type === "percent") {
      const raw = subtotal * (appliedPromo.value / 100);
      return STORE_CONFIG.currency.code === "COP"
        ? Math.round(raw)
        : Math.round(raw * 100) / 100;
    }
    return Math.min(appliedPromo.value, subtotal);
  }, [appliedPromo, subtotal]);

  const afterDiscount = Math.max(
    0,
    Math.round((subtotal - discount) * 100) / 100,
  );

  const shippingFee =
    form.deliveryMethod === "retiro" || afterDiscount === 0
      ? 0
      : afterDiscount >= STORE_CONFIG.shipping.freeThreshold
        ? 0
        : STORE_CONFIG.shipping.standardFee;

  const total = Math.round((afterDiscount + shippingFee) * 100) / 100;

  const freeShippingRemaining = Math.max(
    0,
    Math.round((STORE_CONFIG.shipping.freeThreshold - afterDiscount) * 100) /
      100,
  );
  const freeShippingPct = Math.min(
    100,
    (afterDiscount / STORE_CONFIG.shipping.freeThreshold) * 100,
  );

  const crossSellProducts = useMemo(() => {
    const inCartIds = new Set(cart.map((c) => c.productId));
    const priorityOrder = [
      "grip-wilson",
      "dampener-head",
      "dampener-wilson",
      "grip-convencional",
      "pelotas-penn-championship",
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
        subtotal,
        discount,
        promoCode: discount > 0 && appliedPromo ? appliedPromo.code : null,
        shipping: shippingFee,
        total,
        form: {
          ...form,
          customerName: form.customerName || "Tu nombre",
          address: form.address || "Tu dirección",
        },
      }),
    [previewItems, subtotal, discount, appliedPromo, shippingFee, total, form],
  );

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep("cart");
      setFormErrors({});
      setShowPreview(false);
    }, 220);
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    const found = STORE_CONFIG.promoCodes.find((p) => p.code === code);
    if (!found) {
      setPromoError("Código no válido. Prueba TENNIS10 o MATCHPOINT.");
      return;
    }
    if (found.minSubtotal && subtotal < found.minSubtotal) {
      setPromoError(
        `Este código requiere mínimo ${formatPrice(found.minSubtotal)}.`,
      );
      return;
    }
    setAppliedPromo(found);
    setPromoError(null);
    setPromoInput("");
    onNotify(`Cupón ${found.code} aplicado`);
  };

  const validateCheckout = (): boolean => {
    const errors: Record<string, string> = {};
    if (form.customerName.trim().length < 2) {
      errors.customerName = "Ingresa tu nombre para identificar el pedido.";
    }
    if (form.deliveryMethod === "domicilio") {
      if (form.address.trim().length < 5) {
        errors.address = "Ingresa tu dirección completa de entrega.";
      }
      if (form.city.trim().length < 2) {
        errors.city = "Indica tu ciudad o zona.";
      }
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSendOrder = () => {
    if (!validateCheckout()) return;

    const ref = generateOrderRef();
    const message = buildOrderMessage({
      ref,
      items: previewItems,
      subtotal,
      discount,
      promoCode: discount > 0 && appliedPromo ? appliedPromo.code : null,
      shipping: shippingFee,
      total,
      form,
    });

    const record: OrderRecord = {
      ref,
      createdAt: new Date().toISOString(),
      items: previewItems,
      subtotal,
      discount,
      promoCode: discount > 0 && appliedPromo ? appliedPromo.code : null,
      shipping: shippingFee,
      total,
      deliveryMethod: form.deliveryMethod,
      customerName: form.customerName.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      paymentMethod: form.paymentMethod,
      notes: form.notes.trim(),
      message,
    };

    onSaveCustomer(form);
    setLastOrder(record);
    setStep("confirmed");

    const waUrl = buildWhatsAppUrl(STORE_CONFIG.whatsappNumber, message);
    window.open(waUrl, "_blank", "noopener,noreferrer");
    onOrderConfirmed(record);
    setAppliedPromo(null);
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

  const totalUnits = detailedItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex justify-end bg-ink/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Tu carrito de Tennis House"
      onClick={handleClose}
    >
      <div
        className="animate-drawer-right flex h-full w-full max-w-md flex-col bg-chalk shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-surface px-5 py-4">
          <div className="flex items-center gap-2.5">
            {step === "checkout" && (
              <button
                type="button"
                onClick={() => setStep("cart")}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border text-ink transition-colors hover:bg-stone"
                aria-label="Volver al carrito"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            <div>
              <h2 className="font-serif text-2xl font-semibold leading-none text-ink">
                {step === "cart"
                  ? "Tu pedido"
                  : step === "checkout"
                    ? "Datos de entrega"
                    : "Pedido listo"}
              </h2>
              {step === "cart" && totalUnits > 0 && (
                <p className="mt-1 text-[11px] text-muted tabular-nums">
                  {totalUnits} {totalUnits === 1 ? "unidad" : "unidades"}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-chalk text-ink transition-colors hover:bg-stone"
            aria-label="Cerrar carrito"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        {step === "confirmed" && lastOrder ? (
          <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-court-soft text-court">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-court">
              Referencia {lastOrder.ref}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-semibold text-ink">
              ¡Listo para enviar!
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">
              Abrimos WhatsApp con el resumen de tu pedido por{" "}
              <strong className="font-semibold text-ink tabular-nums">
                {formatPrice(lastOrder.total)}
              </strong>
              . Si no se abrió la app, usa el botón de abajo.
            </p>

            <div className="mt-6 w-full space-y-2.5">
              <a
                href={buildWhatsAppUrl(
                  STORE_CONFIG.whatsappNumber,
                  lastOrder.message,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-court text-sm font-semibold text-chalk transition-colors hover:bg-court-hover"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Reabrir WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => handleCopyText(lastOrder.message)}
                className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-surface text-xs font-semibold text-ink transition-colors hover:bg-stone"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copiar resumen del pedido</span>
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 h-10 w-full cursor-pointer rounded-full text-xs font-medium text-muted transition-colors hover:text-ink"
              >
                Seguir viendo el catálogo
              </button>
            </div>
          </div>
        ) : detailedItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-border bg-surface text-subtle">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
              Tu carrito está vacío
            </h3>
            <p className="mt-1.5 max-w-[260px] text-xs leading-relaxed text-muted">
              Explora raquetas, grips, pelotas y accesorios para armar tu pedido
              directo a WhatsApp.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 cursor-pointer rounded-full bg-court px-6 py-3 text-xs font-semibold text-chalk transition-colors hover:bg-court-hover"
            >
              Explorar catálogo
            </button>
          </div>
        ) : step === "cart" ? (
          <>
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
              {/* Free Shipping Progress */}
              <div className="rounded-2xl border border-border bg-surface p-3.5">
                <div className="flex items-center justify-between text-xs">
                  {freeShippingRemaining === 0 ? (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-court">
                      <Check className="h-3.5 w-3.5" />
                      ¡Tienes envío gratis en tu pedido!
                    </span>
                  ) : (
                    <span className="text-muted">
                      Te faltan{" "}
                      <strong className="font-mono font-semibold text-ink tabular-nums">
                        {formatPrice(freeShippingRemaining)}
                      </strong>{" "}
                      para envío gratis
                    </span>
                  )}
                  <span className="font-mono text-[10px] text-subtle tabular-nums">
                    {Math.round(freeShippingPct)}%
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-stone">
                  <div
                    className="h-full rounded-full bg-court transition-all duration-300"
                    style={{ width: `${freeShippingPct}%` }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <ul className="space-y-3">
                {detailedItems.map((item) => {
                  const thumb = resolveProductImage(
                    item.product,
                    item.selectedOptions,
                  );
                  return (
                    <li
                      key={item.key}
                      className="flex gap-3 rounded-2xl border border-border bg-surface p-3"
                    >
                      <img
                        src={thumb.src}
                        alt={item.product.name}
                        className={`h-20 w-16 shrink-0 rounded-xl ${
                          thumb.fit === "contain"
                            ? "border border-border/60 bg-white object-contain p-1"
                            : "bg-studio object-cover"
                        }`}
                      />
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h4 className="truncate font-serif text-lg font-semibold leading-tight text-ink">
                              {item.product.name}
                            </h4>
                            {item.variantLabel && (
                              <p className="mt-0.5 truncate text-[11px] text-muted">
                                {item.variantLabel}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            className="shrink-0 cursor-pointer rounded-full p-1 text-subtle transition-colors hover:bg-stone hover:text-clay"
                            aria-label={`Eliminar ${item.product.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="mt-auto flex items-center justify-between pt-2">
                          <div className="inline-flex h-7 items-center rounded-full border border-border bg-chalk">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              className="flex h-full w-7 cursor-pointer items-center justify-center text-ink hover:text-court"
                              aria-label="Reducir cantidad"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-5 text-center font-mono text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              className="flex h-full w-7 cursor-pointer items-center justify-center text-ink hover:text-court"
                              aria-label="Aumentar cantidad"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="font-mono text-xs font-semibold text-ink tabular-nums">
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
                <div className="border-t border-border pt-4">
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-subtle">
                    Completa tu bolso
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {crossSellProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center gap-3 rounded-xl border border-border bg-surface/80 p-2"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className={`h-12 w-10 shrink-0 rounded-lg ${
                            product.imageFit === "contain"
                              ? "border border-border/60 bg-white object-contain p-0.5"
                              : "bg-studio object-cover"
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-semibold text-ink">
                            {product.name}
                          </p>
                          <p className="font-mono text-[11px] text-muted tabular-nums">
                            {formatPrice(product.price)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onQuickAddProduct(product)}
                          className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-full border border-border-strong bg-chalk px-3 text-[11px] font-semibold text-ink transition-colors hover:border-court hover:bg-court hover:text-chalk"
                        >
                          <Plus className="h-3 w-3" />
                          <span>Sumar</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Promo Code */}
              <div className="border-t border-border pt-4">
                {appliedPromo ? (
                  <div className="flex items-center justify-between rounded-xl border border-court/25 bg-court-soft px-3.5 py-2.5 text-xs">
                    <div className="flex items-center gap-2 text-court">
                      <Tag className="h-3.5 w-3.5" />
                      <span>
                        <strong>{appliedPromo.code}</strong> ·{" "}
                        {appliedPromo.description}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAppliedPromo(null)}
                      className="cursor-pointer font-semibold text-muted hover:text-ink"
                    >
                      Quitar
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="space-y-1.5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value);
                          setPromoError(null);
                        }}
                        placeholder="Código promocional (ej. TENNIS10)"
                        className="h-10 flex-1 rounded-full border border-border bg-surface px-4 text-xs uppercase tracking-wide text-ink placeholder:normal-case placeholder:tracking-normal placeholder:text-subtle focus:border-court focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="h-10 cursor-pointer rounded-full border border-border-strong bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:bg-stone"
                      >
                        Aplicar
                      </button>
                    </div>
                    {promoError && (
                      <p className="px-2 text-[11px] text-clay">{promoError}</p>
                    )}
                  </form>
                )}
              </div>
            </div>

            {/* Cart Footer */}
            <div className="pb-safe space-y-3 border-t border-border bg-surface px-5 py-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-muted">
                  <span>Subtotal</span>
                  <span className="font-mono text-ink tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                {discount > 0 && appliedPromo && (
                  <div className="flex justify-between text-court">
                    <span>Descuento ({appliedPromo.code})</span>
                    <span className="font-mono tabular-nums">
                      -{formatPrice(discount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-muted">
                  <span>Envío estimado</span>
                  <span className="font-mono text-ink tabular-nums">
                    {shippingFee === 0 ? "Gratis" : formatPrice(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-border pt-2 text-sm font-semibold text-ink">
                  <span>Total estimado</span>
                  <span className="font-mono tabular-nums">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-court text-sm font-semibold text-chalk transition-colors hover:bg-court-hover"
              >
                <span>Continuar al pedido</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Step 2: Checkout Form */}
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
              {/* Delivery Method Toggle */}
              <div>
                <p className="mb-2 text-xs font-semibold text-ink">
                  ¿Cómo quieres recibir tu pedido?
                </p>
                <div className="grid grid-cols-2 gap-1.5 rounded-full border border-border bg-stone p-1">
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        deliveryMethod: "domicilio",
                      }))
                    }
                    className={`cursor-pointer rounded-full py-2 text-xs font-semibold transition-all ${
                      form.deliveryMethod === "domicilio"
                        ? "bg-surface text-ink shadow-xs"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    Envío a domicilio
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({ ...prev, deliveryMethod: "retiro" }))
                    }
                    className={`cursor-pointer rounded-full py-2 text-xs font-semibold transition-all ${
                      form.deliveryMethod === "retiro"
                        ? "bg-surface text-ink shadow-xs"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    Retiro en Club ($0)
                  </button>
                </div>
                {form.deliveryMethod === "retiro" && (
                  <p className="mt-2 rounded-xl border border-border bg-surface px-3 py-2 text-[11px] text-muted">
                    {STORE_CONFIG.shipping.pickupPoint} ·{" "}
                    {STORE_CONFIG.schedule}
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="checkout-name"
                    className="mb-1 block text-xs font-medium text-ink"
                  >
                    Nombre completo *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={form.customerName}
                    onChange={(e) => {
                      setForm((prev) => ({
                        ...prev,
                        customerName: e.target.value,
                      }));
                      setFormErrors((prev) => ({ ...prev, customerName: "" }));
                    }}
                    placeholder="Ej. Carlos Mendoza"
                    className="h-11 w-full rounded-xl border border-border bg-surface px-3.5 text-sm text-ink placeholder:text-subtle focus:border-court focus:outline-none"
                  />
                  {formErrors.customerName && (
                    <p className="mt-1 text-[11px] text-clay">
                      {formErrors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="mb-1 block text-xs font-medium text-ink"
                  >
                    Teléfono (opcional)
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="Ej. +57 300 000 0000"
                    className="h-11 w-full rounded-xl border border-border bg-surface px-3.5 text-sm text-ink placeholder:text-subtle focus:border-court focus:outline-none"
                  />
                </div>

                {form.deliveryMethod === "domicilio" && (
                  <>
                    <div>
                      <label
                        htmlFor="checkout-address"
                        className="mb-1 block text-xs font-medium text-ink"
                      >
                        Dirección de entrega *
                      </label>
                      <input
                        id="checkout-address"
                        type="text"
                        value={form.address}
                        onChange={(e) => {
                          setForm((prev) => ({
                            ...prev,
                            address: e.target.value,
                          }));
                          setFormErrors((prev) => ({ ...prev, address: "" }));
                        }}
                        placeholder="Calle, número, apto / conjunto"
                        className="h-11 w-full rounded-xl border border-border bg-surface px-3.5 text-sm text-ink placeholder:text-subtle focus:border-court focus:outline-none"
                      />
                      {formErrors.address && (
                        <p className="mt-1 text-[11px] text-clay">
                          {formErrors.address}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-city"
                        className="mb-1 block text-xs font-medium text-ink"
                      >
                        Ciudad / Barrio *
                      </label>
                      <input
                        id="checkout-city"
                        type="text"
                        value={form.city}
                        onChange={(e) => {
                          setForm((prev) => ({
                            ...prev,
                            city: e.target.value,
                          }));
                          setFormErrors((prev) => ({ ...prev, city: "" }));
                        }}
                        placeholder="Ej. Bogotá · Chapinero"
                        className="h-11 w-full rounded-xl border border-border bg-surface px-3.5 text-sm text-ink placeholder:text-subtle focus:border-court focus:outline-none"
                      />
                      {formErrors.city && (
                        <p className="mt-1 text-[11px] text-clay">
                          {formErrors.city}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>

              {/* Payment Method */}
              <div>
                <p className="mb-2 text-xs font-medium text-ink">
                  Método de pago preferido
                </p>
                <div className="flex flex-wrap gap-2">
                  {STORE_CONFIG.paymentMethods.map((method: PaymentMethod) => {
                    const active = form.paymentMethod === method;
                    return (
                      <button
                        key={method}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            paymentMethod: method,
                          }))
                        }
                        className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-all ${
                          active
                            ? "border-court bg-court text-chalk"
                            : "border-border bg-surface text-ink hover:border-border-strong"
                        }`}
                      >
                        {method}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label
                  htmlFor="checkout-notes"
                  className="mb-1 block text-xs font-medium text-ink"
                >
                  Notas del pedido (opcional)
                </label>
                <textarea
                  id="checkout-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  placeholder="Ej. Encordar a 52 lb, entregar después de las 2 pm..."
                  className="w-full resize-none rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-subtle focus:border-court focus:outline-none"
                />
              </div>

              {/* Collapsible WhatsApp Message Preview */}
              <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                <button
                  type="button"
                  onClick={() => setShowPreview((p) => !p)}
                  className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-xs font-semibold text-ink hover:bg-stone/50"
                >
                  <span>Vista previa del mensaje de WhatsApp</span>
                  {showPreview ? (
                    <ChevronUp className="h-4 w-4 text-muted" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-muted" />
                  )}
                </button>
                {showPreview && (
                  <pre className="whitespace-pre-wrap border-t border-border bg-chalk px-4 py-3 font-sans text-[11px] leading-relaxed text-muted">
                    {previewMessage}
                  </pre>
                )}
              </div>
            </div>

            {/* Checkout Footer */}
            <div className="pb-safe space-y-2.5 border-t border-border bg-surface px-5 py-4">
              <div className="flex items-center justify-between text-sm font-semibold text-ink">
                <span>Total a confirmar</span>
                <span className="font-mono tabular-nums">
                  {formatPrice(total)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleSendOrder}
                className="flex h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-court text-sm font-semibold text-chalk transition-colors hover:bg-court-hover"
              >
                <svg
                  className="h-4 w-4 fill-current text-volt"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42Zm-8.46 18.33h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.9 9.88Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                </svg>
                <span>Enviar pedido por WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => handleCopyText(previewMessage)}
                className="flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full text-xs font-medium text-muted transition-colors hover:bg-stone hover:text-ink"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Solo copiar resumen</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
