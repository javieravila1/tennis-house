import { ArrowRight, Heart, Minus, Plus } from "lucide-react";
import { getCategoryShortLabel } from "../data/products";
import type { Product } from "../types/store";
import { formatPrice } from "../utils/format";

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  totalInCart: number;
  defaultVariantQty: number;
  onOpenDetail: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
  onDecrementDefault: (product: Product) => void;
}

export function ProductCard({
  product,
  isFavorite,
  totalInCart,
  defaultVariantQty,
  onOpenDetail,
  onToggleFavorite,
  onQuickAdd,
  onDecrementDefault,
}: ProductCardProps) {
  const swatchGroup = product.optionGroups.find((g) => g.type === "swatch");
  const needsConfiguration = product.optionGroups.some(
    (g) => g.choices.length > 1,
  );
  const isContain = product.imageFit === "contain";
  const choices = swatchGroup?.choices ?? [];

  return (
    <article className="pro-card group flex min-w-0 flex-col overflow-hidden rounded-xl">
      {/* Top Technical Telemetry Bar — always 1 clean line on mobile & desktop */}
      <div className="flex items-center justify-between gap-1.5 border-b border-ink/10 bg-[#F5F7F4] px-2.5 py-1.5 sm:px-3">
        <span className="min-w-0 truncate font-mono text-[9px] font-extrabold uppercase tracking-[0.08em] text-court sm:text-[10px] sm:tracking-[0.14em]">
          // {getCategoryShortLabel(product.category)}
        </span>

        {choices.length > 0 ? (
          <>
            {/* Mobile compact swatches (max 3 dots + count) */}
            <div
              className="flex shrink-0 items-center gap-1 sm:hidden"
              aria-label={`Colores: ${choices.map((c) => c.label).join(", ")}`}
            >
              {choices.slice(0, choices.length > 4 ? 3 : 4).map((choice) => (
                <span
                  key={choice.id}
                  title={choice.label}
                  className="h-2 w-2 rounded-full border border-black/25"
                  style={{ backgroundColor: choice.hex ?? "#E5E2DC" }}
                />
              ))}
              {choices.length > 4 && (
                <span className="font-mono text-[9px] font-extrabold text-muted">
                  +{choices.length - 3}
                </span>
              )}
            </div>

            {/* Tablet/Desktop full swatches */}
            <div
              className="hidden shrink-0 items-center gap-1 sm:flex"
              aria-label={`Colores: ${choices.map((c) => c.label).join(", ")}`}
            >
              {choices.slice(0, 7).map((choice) => (
                <span
                  key={choice.id}
                  title={choice.label}
                  className="h-2.5 w-2.5 rounded-full border border-black/25"
                  style={{ backgroundColor: choice.hex ?? "#E5E2DC" }}
                />
              ))}
            </div>
          </>
        ) : (
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-court/40" />
        )}
      </div>

      {/* Studio Product Viewport */}
      <div
        className={`relative aspect-square w-full overflow-hidden border-b border-ink/10 ${
          isContain ? "bg-white" : "bg-studio"
        }`}
      >
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="block h-full w-full cursor-pointer text-left focus-visible:outline-none"
          aria-label={`Ver ficha técnica de ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-105 ${
              isContain ? "object-contain p-3 sm:p-3.5" : "object-cover"
            }`}
          />
        </button>

        {/* Bold Athletic Badge */}
        {product.badge && (
          <span className="pointer-events-none absolute left-2 top-2 rounded bg-arena px-1.5 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider text-volt shadow-xs sm:left-2.5 sm:top-2.5 sm:px-2 sm:text-[10px]">
            {product.badge}
          </span>
        )}

        {/* Favorite Button */}
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className={`absolute right-2 top-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border transition-all sm:right-2.5 sm:top-2.5 sm:h-8 sm:w-8 ${
            isFavorite
              ? "border-clay bg-clay text-white shadow-xs"
              : "border-ink/15 bg-white/90 text-ink/70 hover:border-ink hover:text-ink"
          }`}
          aria-label={
            isFavorite ? "Quitar de guardados" : "Guardar equipamiento"
          }
          aria-pressed={isFavorite}
        >
          <Heart
            className={`h-3.5 w-3.5 ${isFavorite ? "fill-current" : ""}`}
          />
        </button>

        {/* In-Bag Indicator */}
        {totalInCart > 0 && (
          <div className="pointer-events-none absolute bottom-2 left-2 rounded bg-volt px-2 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider text-arena shadow-xs tabular-nums sm:bottom-2.5 sm:left-2.5 sm:text-[10px]">
            EN BOLSO · {totalInCart}
          </div>
        )}
      </div>

      {/* Product Data & Full-Width Responsive Trigger */}
      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="cursor-pointer text-left"
        >
          <h3 className="line-clamp-2 font-display text-[19px] font-black uppercase leading-[1.03] tracking-wide text-ink transition-colors group-hover:text-court sm:text-2xl">
            {product.name}
          </h3>
        </button>

        <p className="mt-1 line-clamp-1 text-[11px] font-medium text-muted sm:text-xs">
          {product.shortDesc}
        </p>

        {/* Price + Full-Width Action Bar (never clips on mobile) */}
        <div className="mt-auto space-y-2.5 pt-3">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-base font-extrabold text-ink tabular-nums sm:text-lg">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="font-mono text-[11px] text-subtle line-through tabular-nums">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          {!needsConfiguration && defaultVariantQty > 0 ? (
            <div className="flex h-9 w-full items-center justify-between overflow-hidden rounded-lg border-2 border-arena bg-volt text-arena">
              <button
                type="button"
                onClick={() => onDecrementDefault(product)}
                className="flex h-full w-10 cursor-pointer items-center justify-center transition-colors hover:bg-volt-hover"
                aria-label={`Quitar una unidad de ${product.name}`}
              >
                <Minus className="h-3.5 w-3.5 stroke-[2.5]" />
              </button>
              <span className="text-center font-mono text-xs font-extrabold tabular-nums">
                {defaultVariantQty}
              </span>
              <button
                type="button"
                onClick={() => onQuickAdd(product)}
                className="flex h-full w-10 cursor-pointer items-center justify-center transition-colors hover:bg-volt-hover"
                aria-label={`Sumar otra unidad de ${product.name}`}
              >
                <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() =>
                needsConfiguration ? onOpenDetail(product) : onQuickAdd(product)
              }
              className="flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-arena px-3 font-display text-sm font-extrabold uppercase tracking-wider text-white transition-all hover:bg-volt hover:text-arena"
              aria-label={
                needsConfiguration
                  ? `Elegir color o referencia de ${product.name}`
                  : `Sumar ${product.name} al bolso`
              }
            >
              {needsConfiguration ? (
                <>
                  <span>Elegir</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5 shrink-0 stroke-[2.5]" />
                  <span>Sumar</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
