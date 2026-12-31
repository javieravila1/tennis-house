import { Clock, ExternalLink, MessageCircle, Ruler, X } from "lucide-react";
import { useEffect } from "react";
import { STORE_CONFIG } from "../config/store";
import type { OrderRecord } from "../types/store";
import { formatPrice } from "../utils/format";
import { buildDirectWhatsAppUrl, buildWhatsAppUrl } from "../utils/whatsapp";

export type InfoTab = "grip" | "pedidos";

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
    note: "Muy usada en manos medianas",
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
      className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-arena/75 p-0 backdrop-blur-xs sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Centro técnico Tennis House"
      onClick={onClose}
    >
      <div
        className="animate-sheet-responsive flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border-2 border-arena bg-surface shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-volt/35 bg-arena px-5 py-4 text-white">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-volt">
              TENNIS HOUSE // PRO SHOP
            </p>
            <h2 className="font-display text-2xl font-black uppercase italic leading-none">
              Centro Técnico &amp; Pedidos
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/20 bg-white/10 text-volt transition-colors hover:border-volt"
            aria-label="Cerrar ventana"
          >
            <X className="h-4 w-4 stroke-[2.5]" />
          </button>
        </div>

        {/* 2 Tabs Only: Technical Grip Guide & WhatsApp Orders */}
        <div className="flex gap-2 border-b-2 border-ink/10 bg-concrete px-5 py-2.5">
          <button
            type="button"
            onClick={() => onTabChange("grip")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 px-3.5 py-1.5 font-display text-base font-extrabold uppercase tracking-wider transition-all ${
              activeTab === "grip"
                ? "border-arena bg-arena text-volt"
                : "border-ink/15 bg-surface text-ink hover:border-ink"
            }`}
          >
            <Ruler className="h-3.5 w-3.5" />
            <span>Guía de Grip &amp; Tensión</span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange("pedidos")}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-2 px-3.5 py-1.5 font-display text-base font-extrabold uppercase tracking-wider transition-all ${
              activeTab === "pedidos"
                ? "border-arena bg-arena text-volt"
                : "border-ink/15 bg-surface text-ink hover:border-ink"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>Mis Pedidos</span>
            {orders.length > 0 && (
              <span className="font-mono text-xs tabular-nums">
                ({orders.length})
              </span>
            )}
          </button>
        </div>

        <div className="pb-safe flex-1 space-y-5 overflow-y-auto p-5">
          {activeTab === "grip" && (
            <>
              <p className="text-xs leading-relaxed text-muted">
                Sujeta la raqueta con empuñadura de derecha: entre las puntas de
                los dedos y la base del pulgar debe caber{" "}
                <strong className="text-ink">un dedo índice</strong>. Un{" "}
                <strong className="text-ink">overgrip nuevo</strong> mejora la
                tracción, absorbe el sudor y suma aprox. 0.5 mm al agarre.
              </p>

              <div className="overflow-hidden rounded-xl border-2 border-ink/15">
                <table className="w-full text-left text-xs">
                  <thead className="bg-arena font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-volt">
                    <tr>
                      <th className="px-3.5 py-2.5">Talla</th>
                      <th className="px-3.5 py-2.5">Pulgadas</th>
                      <th className="px-3.5 py-2.5">Perímetro</th>
                      <th className="hidden px-3.5 py-2.5 sm:table-cell">
                        Referencia
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink/10 bg-surface">
                    {GRIP_SIZES.map((row) => (
                      <tr key={row.size}>
                        <td className="px-3.5 py-2.5 font-mono font-extrabold text-court">
                          {row.size}
                        </td>
                        <td className="px-3.5 py-2.5 font-mono font-bold text-ink">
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

              <div className="rounded-xl border-2 border-ink/12 bg-concrete p-4">
                <h3 className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-ink">
                  Referencia rápida de tensión en cancha
                </h3>
                <div className="mt-2.5 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg border border-ink/12 bg-surface p-3">
                    <p className="font-display text-lg font-black uppercase text-court">
                      Más Potencia
                    </p>
                    <p className="font-mono text-xs font-extrabold text-ink">
                      48 – 52 LB
                    </p>
                    <p className="mt-1 text-[11px] text-muted">
                      Mayor salida de bola y confort en brazo.
                    </p>
                  </div>
                  <div className="rounded-lg border border-ink/12 bg-surface p-3">
                    <p className="font-display text-lg font-black uppercase text-clay">
                      Más Control
                    </p>
                    <p className="font-mono text-xs font-extrabold text-ink">
                      53 – 57 LB
                    </p>
                    <p className="mt-1 text-[11px] text-muted">
                      Precisión firme para swings completos.
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={buildDirectWhatsAppUrl(STORE_CONFIG.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-volt font-display text-lg font-black uppercase tracking-wider text-arena transition-colors hover:bg-volt-hover"
              >
                <MessageCircle className="h-4 w-4 stroke-[2.5]" />
                <span>Asesoría directa por WhatsApp</span>
              </a>
            </>
          )}

          {activeTab === "pedidos" && (
            <>
              {orders.length === 0 ? (
                <div className="py-10 text-center">
                  <Clock className="mx-auto h-8 w-8 text-subtle" />
                  <p className="mt-3 font-display text-2xl font-black uppercase italic text-ink">
                    Sin pedidos guardados aún
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Tus pedidos enviados a WhatsApp desde este navegador quedan
                    guardados aquí por si quieres repetirlos en un toque.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3">
                  {orders.map((order) => (
                    <li
                      key={order.ref}
                      className="rounded-xl border-2 border-ink/15 bg-concrete p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="rounded bg-arena px-2 py-0.5 font-mono text-xs font-extrabold text-volt">
                            {order.ref}
                          </span>
                          <p className="mt-1 font-mono text-[11px] text-muted">
                            {new Date(order.createdAt).toLocaleString("es-CO", {
                              dateStyle: "medium",
                              timeStyle: "short",
                            })}
                          </p>
                        </div>
                        <span className="font-mono text-base font-extrabold text-ink tabular-nums">
                          {formatPrice(order.total)}
                        </span>
                      </div>

                      <ul className="mt-2.5 space-y-1 border-t border-ink/10 pt-2.5 text-xs font-medium text-ink">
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
                        className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-lg bg-arena px-3.5 font-display text-sm font-extrabold uppercase tracking-wider text-volt transition-colors hover:bg-volt hover:text-arena"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Reenviar por WhatsApp</span>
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
