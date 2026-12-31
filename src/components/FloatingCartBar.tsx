import { ArrowRight, ShoppingBag } from "lucide-react";
import { formatPrice } from "../utils/format";
import { getTennisScore } from "../utils/whatsapp";

interface FloatingCartBarProps {
  itemCount: number;
  subtotal: number;
  onOpenCart: () => void;
}

export function FloatingCartBar({
  itemCount,
  subtotal,
  onOpenCart,
}: FloatingCartBarProps) {
  if (itemCount === 0) return null;

  const score = getTennisScore(itemCount);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-4 pb-[env(safe-area-inset-bottom)]">
      <button
        type="button"
        onClick={onOpenCart}
        className="animate-slide-up pointer-events-auto flex w-full max-w-md cursor-pointer items-center justify-between gap-3 rounded-xl border-2 border-volt bg-arena px-4 py-3 text-white shadow-[0_14px_34px_rgba(7,20,14,0.55)] transition-transform hover:scale-[1.015] active:scale-[0.99]"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-volt text-arena">
            <ShoppingBag className="h-4 w-4 stroke-[2.5]" />
          </span>
          <div className="text-left leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="font-display text-base font-black uppercase tracking-wider text-white">
                {itemCount} {itemCount === 1 ? "Artículo" : "Artículos"}
              </span>
              <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-volt">
                PTS {score.points}
              </span>
            </div>
            <p className="font-mono text-xs font-extrabold text-volt tabular-nums">
              {formatPrice(subtotal)}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-lg bg-volt px-3 py-2 font-display text-sm font-black uppercase tracking-wider text-arena">
          <span>Pedir WhatsApp</span>
          <ArrowRight className="h-3.5 w-3.5 stroke-[2.5]" />
        </span>
      </button>
    </div>
  );
}
