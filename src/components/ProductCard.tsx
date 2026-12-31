import { ArrowRight, Heart, Minus, Plus } from "lucide-react";
import { getCategoryLabel } from "../data/products";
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

  return (
    <article className="pro-card group flex flex-col overflow-hidden rounded-xl">
      {/* Top Technical Telemetry Bar */}
      <div className="flex items-center justify-between gap-2 border-b border-ink/10 bg-[#F5F7F4] px-3 py-1.5">
        <span className="font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] text-court">
          // {getCategoryLabel(product.category)}
        </span>

        {swatchGroup && swatchGroup.choices.length > 0 ? (
          <div
            className="flex items-center gap-1"
            aria-label={`Colores: ${swatchGroup.choices.map((c) => c.label).join(", ")}`}
          >
            {swatchGroup.choices.slice(0, 7).map((choice) => (
              <span
                key={choice.id}
                title={choice.label}
                className="h-2.5 w-2.5 rounded-full border border-black/25"
                style={{ backgroundColor: choice.hex ?? "#E5E2DC" }}
              />
            ))}
          </div>
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-court/40" />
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
              isContain ? "object-contain p-3.5" : "object-cover"
            }`}
          />
        </button>

        {/* Bold Athletic Badge */}
        {product.badge && (
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded bg-arena px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-volt shadow-xs">
            {product.badge}
          </span>
        )}

        {/* Favorite Button */}
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className={`absolute right-2.5 top-2.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border transition-all ${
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

        {/* In-Bag Score Indicator */}
        {totalInCart > 0 && (
          <div className="pointer-events-none absolute bottom-2.5 left-2.5 rounded bg-volt px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-arena shadow-xs tabular-nums">
            EN BOLSO · {totalInCart}
          </div>
        )}
      </div>

      {/* Product Data & Trigger */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="cursor-pointer text-left"
        >
          <h3 className="line-clamp-2 font-display text-xl font-black uppercase leading-[1.02] tracking-wide text-ink transition-colors group-hover:text-court sm:text-2xl">
            {product.name}
          </h3>
        </button>

        <p className="mt-1 line-clamp-1 text-xs font-medium text-muted">
          {product.shortDesc}
        </p>

        {/* Price + Action Bar */}
        <div className="mt-auto pt-3.5">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              {product.compareAtPrice && (
                <span className="block font-mono text-[11px] text-subtle line-through tabular-nums">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
              <span className="font-mono text-base font-extrabold text-ink tabular-nums sm:text-lg">
                {formatPrice(product.price)}
              </span>
            </div>

            {!needsConfiguration && defaultVariantQty > 0 ? (
              <div className="inline-flex h-9 items-center overflow-hidden rounded-lg border-2 border-arena bg-volt text-arena">
                <button
                  type="button"
                  onClick={() => onDecrementDefault(product)}
                  className="flex h-full w-8 cursor-pointer items-center justify-center transition-colors hover:bg-volt-hover"
                  aria-label={`Quitar una unidad de ${product.name}`}
                >
                  <Minus className="h-3.5 w-3.5 stroke-[2.5]" />
                </button>
                <span className="min-w-6 text-center font-mono text-xs font-extrabold tabular-nums">
                  {defaultVariantQty}
                </span>
                <button
                  type="button"
                  onClick={() => onQuickAdd(product)}
                  className="flex h-full w-8 cursor-pointer items-center justify-center transition-colors hover:bg-volt-hover"
                  aria-label={`Sumar otra unidad de ${product.name}`}
                >
                  <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() =>
                  needsConfiguration
                    ? onOpenDetail(product)
                    : onQuickAdd(product)
                }
                className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg bg-arena px-3 font-display text-sm font-extrabold uppercase tracking-wider text-white transition-all hover:bg-volt hover:text-arena"
                aria-label={
                  needsConfiguration
                    ? `Elegir color o referencia de ${product.name}`
                    : `Sumar ${product.name} al bolso`
                }
              >
                {needsConfiguration ? (
                  <>
                    <span>Elegir</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                    <span>Sumar</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
