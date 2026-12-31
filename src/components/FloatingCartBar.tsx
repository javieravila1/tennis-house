import { ArrowRight, ShoppingBag } from "lucide-react";
import { formatPrice } from "../utils/format";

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

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-4 pb-[env(safe-area-inset-bottom)]">
      <button
        type="button"
        onClick={onOpenCart}
        className="animate-slide-up pointer-events-auto flex w-full max-w-sm cursor-pointer items-center justify-between gap-4 rounded-full border border-court-hover bg-court px-4 py-3 text-chalk shadow-xl shadow-court/25 transition-transform hover:scale-[1.015] active:scale-[0.99]"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-volt text-ink">
            <ShoppingBag className="h-4 w-4" />
          </span>
          <div className="text-left leading-tight">
            <p className="text-xs font-semibold tabular-nums">
              {itemCount} {itemCount === 1 ? "producto" : "productos"}
            </p>
            <p className="font-mono text-[11px] text-chalk/80 tabular-nums">
              {formatPrice(subtotal)}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-volt">
          Ver pedido
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </button>
    </div>
  );
}
