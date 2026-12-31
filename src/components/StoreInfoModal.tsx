import {
  Clock,
  CreditCard,
  ExternalLink,
  MessageCircle,
  Ruler,
  Truck,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { STORE_CONFIG } from "../config/store";
import type { OrderRecord } from "../types/store";
import { formatPrice } from "../utils/format";
import { buildDirectWhatsAppUrl, buildWhatsAppUrl } from "../utils/whatsapp";

export type InfoTab = "envios" | "grip" | "pedidos";

interface StoreInfoModalProps {
  isOpen: boolean;
  activeTab: InfoTab;
  orders: OrderRecord[];
  onTabChange: (tab: InfoTab) => void;
  onClose: () => void;
}

const GRIP_SIZES = [
  {
    size: "L1",
    inches: '4 1/8"',
    mm: "105 mm",
    note: "Mano pequeña / Junior avanzado",
  },
  {
    size: "L2",
    inches: '4 1/4"',
    mm: "108 mm",
    note: "Más popular en mujeres y manos medianas",
  },
  {
    size: "L3",
    inches: '4 3/8"',
    mm: "111 mm",
    note: "Estándar más usado en adultos",
  },
  {
    size: "L4",
    inches: '4 1/2"',
    mm: "114 mm",
    note: "Mano grande / Máxima firmeza",
  },
];

export function StoreInfoModal({
  isOpen,
  activeTab,
  orders,
  onTabChange,
  onClose,
}: StoreInfoModalProps) {
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-ink/45 p-0 backdrop-blur-[2px] sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Información de Tennis House"
      onClick={onClose}
    >
      <div
        className="animate-sheet-responsive flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl border border-border bg-surface shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-serif text-2xl font-semibold text-ink">
            Guía &amp; Atención
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-chalk text-ink transition-colors hover:bg-stone"
            aria-label="Cerrar ventana"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1.5 border-b border-border bg-chalk px-5 py-2.5">
          <button
            type="button"
            onClick={() => onTabChange("envios")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === "envios"
                ? "bg-court text-chalk"
                : "text-muted hover:bg-stone hover:text-ink"
            }`}
          >
            <Truck className="h-3.5 w-3.5" />
            Envíos &amp; Pagos
          </button>
          <button
            type="button"
            onClick={() => onTabChange("grip")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === "grip"
                ? "bg-court text-chalk"
                : "text-muted hover:bg-stone hover:text-ink"
            }`}
          >
            <Ruler className="h-3.5 w-3.5" />
            Guía de Grip
          </button>
          <button
            type="button"
            onClick={() => onTabChange("pedidos")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeTab === "pedidos"
                ? "bg-court text-chalk"
                : "text-muted hover:bg-stone hover:text-ink"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            Mis Pedidos
            {orders.length > 0 && (
              <span className="tabular-nums opacity-80">({orders.length})</span>
            )}
          </button>
        </div>

        <div className="pb-safe flex-1 space-y-5 overflow-y-auto p-5">
          {activeTab === "envios" && (
            <>
              <div className="rounded-2xl border border-border bg-chalk p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-court">
                  <Truck className="h-4 w-4" />
                  <span>Envíos y tiempos</span>
                </div>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-muted">
                  <li>
                    • <strong className="text-ink">Envío estándar:</strong>{" "}
                    {formatPrice(STORE_CONFIG.shipping.standardFee)} (entrega
                    estimada {STORE_CONFIG.shipping.estimatedDays}).
                  </li>
                  <li>
                    • <strong className="text-ink">Envío gratis:</strong> en
                    pedidos desde{" "}
                    {formatPrice(STORE_CONFIG.shipping.freeThreshold)}.
                  </li>
                  <li>
                    • <strong className="text-ink">Retiro sin costo:</strong>{" "}
                    {STORE_CONFIG.shipping.pickupPoint}.
                  </li>
                  <li>
                    • <strong className="text-ink">Horario de atención:</strong>{" "}
                    {STORE_CONFIG.schedule}.
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-chalk p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-court">
                  <CreditCard className="h-4 w-4" />
                  <span>Medios de pago</span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {STORE_CONFIG.paymentMethods.map((method) => (
                    <span
                      key={method}
                      className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink"
                    >
                      {method}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-[11px] leading-relaxed text-muted">
                  No pagas nada aquí: al enviar tu pedido por WhatsApp
                  confirmamos stock al instante y coordinamos el pago y envío
                  contigo.
                </p>
              </div>

              <a
                href={buildDirectWhatsAppUrl(STORE_CONFIG.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-court text-xs font-semibold text-chalk transition-colors hover:bg-court-hover"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Hablar con un asesor en WhatsApp</span>
              </a>
            </>
          )}

          {activeTab === "grip" && (
            <>
              <p className="text-xs leading-relaxed text-muted">
                Sujeta la raqueta con empuñadura de derecha: entre las puntas de
                los dedos y la base del pulgar debe caber cómodamente{" "}
                <strong className="text-ink">un dedo índice</strong>. Si dudas
                entre dos tallas, elige la menor: siempre puedes sumar un
                overgrip.
              </p>

              <div className="overflow-hidden rounded-2xl border border-border">
                <table className="w-full text-left text-xs">
                  <thead className="bg-chalk text-[10px] font-semibold uppercase tracking-[0.12em] text-subtle">
                    <tr>
                      <th className="px-3.5 py-2.5">Talla</th>
                      <th className="px-3.5 py-2.5">Pulgadas</th>
                      <th className="px-3.5 py-2.5">Perímetro</th>
                      <th className="hidden px-3.5 py-2.5 sm:table-cell">
                        Referencia
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-surface">
                    {GRIP_SIZES.map((row) => (
                      <tr key={row.size}>
                        <td className="px-3.5 py-2.5 font-mono font-semibold text-court">
                          {row.size}
                        </td>
                        <td className="px-3.5 py-2.5 font-mono text-ink">
                          {row.inches}
                        </td>
                        <td className="px-3.5 py-2.5 font-mono text-muted">
                          {row.mm}
                        </td>
                        <td className="hidden px-3.5 py-2.5 text-muted sm:table-cell">
                          {row.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-2xl border border-border bg-chalk p-4">
                <h3 className="text-xs font-semibold text-ink">
                  Referencia rápida de tensión de encordado
                </h3>
                <div className="mt-2 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-border bg-surface p-3">
                    <p className="font-semibold text-court">Más potencia</p>
                    <p className="mt-0.5 font-mono text-[11px] text-ink">
                      48 – 52 lb
                    </p>
                    <p className="mt-1 text-[11px] text-muted">
                      Mayor efecto trampolín y confort en brazo.
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-surface p-3">
                    <p className="font-semibold text-clay">Más control</p>
                    <p className="mt-0.5 font-mono text-[11px] text-ink">
                      53 – 57 lb
                    </p>
                    <p className="mt-1 text-[11px] text-muted">
                      Respuesta firme y precisa para swings rápidos.
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === "pedidos" && (
            <>
              {orders.length === 0 ? (
                <div className="py-10 text-center">
                  <Clock className="mx-auto h-8 w-8 text-subtle" />
                  <p className="mt-3 font-serif text-xl font-medium text-ink">
                    Aún no hay pedidos guardados
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Los pedidos que envíes por WhatsApp desde este dispositivo
                    aparecerán aquí para reenviarlos fácilmente.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {orders.map((order) => (
                    <li
                      key={order.ref}
                      className="rounded-2xl border border-border bg-chalk p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="font-mono text-xs font-semibold text-court">
                            {order.ref}
                          </span>
                          <p className="mt-0.5 text-[11px] text-muted">
                            {new Date(order.createdAt).toLocaleString("es-ES", {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })}
                          </p>
                        </div>
                        <span className="font-mono text-sm font-semibold text-ink tabular-nums">
                          {formatPrice(order.total)}
                        </span>
                      </div>

                      <ul className="mt-2.5 space-y-1 border-t border-border/80 pt-2.5 text-xs text-muted">
                        {order.items.map((item, idx) => (
                          <li key={`${order.ref}-${idx}`} className="truncate">
                            {item.quantity}× {item.name}
                            {item.variantLabel ? ` (${item.variantLabel})` : ""}
                          </li>
                        ))}
                      </ul>

                      <a
                        href={buildWhatsAppUrl(
                          STORE_CONFIG.whatsappNumber,
                          order.message,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-full border border-court/25 bg-surface px-3.5 text-xs font-semibold text-court transition-colors hover:bg-court hover:text-chalk"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Reenviar por WhatsApp
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
