import { Heart, Minus, Plus } from "lucide-react";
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

  const badgeStyles =
    product.badge === "Ahorro"
      ? "bg-clay text-white"
      : product.badge === "Nuevo"
        ? "bg-court text-chalk"
        : "bg-surface/95 text-ink border border-border";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-md">
      {/* Image Area */}
      <div
        className={`relative aspect-[4/5] w-full overflow-hidden ${
          isContain ? "bg-white" : "bg-studio"
        }`}
      >
        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="block h-full w-full cursor-pointer text-left focus-visible:outline-none"
          aria-label={`Ver detalles de ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
              isContain ? "object-contain p-3" : "object-cover"
            }`}
          />
        </button>

        {/* Top-left Badge */}
        {product.badge && (
          <span
            className={`pointer-events-none absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] backdrop-blur-xs ${badgeStyles}`}
          >
            {product.badge}
          </span>
        )}

        {/* Top-right Favorite Toggle */}
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className={`absolute right-2.5 top-2.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border backdrop-blur-sm transition-colors ${
            isFavorite
              ? "border-clay/20 bg-surface text-clay shadow-xs"
              : "border-border/70 bg-surface/85 text-muted hover:bg-surface hover:text-ink"
          }`}
          aria-label={
            isFavorite ? "Quitar de favoritos" : "Guardar en favoritos"
          }
          aria-pressed={isFavorite}
        >
          <Heart
            className={`h-3.5 w-3.5 ${isFavorite ? "fill-current" : ""}`}
          />
        </button>

        {/* In-cart pill indicator */}
        {totalInCart > 0 && (
          <div className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-court/95 px-2.5 py-1 text-[10px] font-semibold text-chalk shadow-xs backdrop-blur-xs tabular-nums">
            {totalInCart} en carrito
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-subtle">
            {getCategoryLabel(product.category)}
          </span>
          {swatchGroup && swatchGroup.choices.length > 0 && (
            <div
              className="flex items-center gap-1"
              aria-label={`Colores: ${swatchGroup.choices.map((c) => c.label).join(", ")}`}
            >
              {swatchGroup.choices.slice(0, 7).map((choice) => (
                <span
                  key={choice.id}
                  title={choice.label}
                  className="h-2.5 w-2.5 rounded-full border border-black/15"
                  style={{ backgroundColor: choice.hex ?? "#E5E2DC" }}
                />
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => onOpenDetail(product)}
          className="mt-1.5 cursor-pointer text-left"
        >
          <h3 className="line-clamp-2 font-serif text-[19px] font-semibold leading-tight text-ink transition-colors group-hover:text-court sm:text-xl">
            {product.name}
          </h3>
        </button>

        <p className="mt-1 line-clamp-1 text-xs text-muted">
          {product.shortDesc}
        </p>

        {/* Footer: Price & Smart Add */}
        <div className="mt-auto flex items-end justify-between gap-2 pt-3.5">
          <div className="flex flex-col">
            {product.compareAtPrice && (
              <span className="text-[11px] text-subtle line-through tabular-nums">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
            <span className="font-mono text-sm font-semibold text-ink tabular-nums sm:text-[15px]">
              {needsConfiguration ? "Desde " : ""}
              {formatPrice(product.price)}
            </span>
          </div>

          {!needsConfiguration && defaultVariantQty > 0 ? (
            <div className="inline-flex h-8 items-center overflow-hidden rounded-full border border-court bg-court text-chalk">
              <button
                type="button"
                onClick={() => onDecrementDefault(product)}
                className="flex h-full w-7 cursor-pointer items-center justify-center transition-colors hover:bg-court-hover"
                aria-label={`Quitar una unidad de ${product.name}`}
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-5 text-center text-xs font-semibold tabular-nums">
                {defaultVariantQty}
              </span>
              <button
                type="button"
                onClick={() => onQuickAdd(product)}
                className="flex h-full w-7 cursor-pointer items-center justify-center transition-colors hover:bg-court-hover"
                aria-label={`Agregar otra unidad de ${product.name}`}
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() =>
                needsConfiguration ? onOpenDetail(product) : onQuickAdd(product)
              }
              className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-border-strong bg-chalk px-3 text-xs font-semibold text-ink transition-colors hover:border-court hover:bg-court hover:text-chalk"
              aria-label={
                needsConfiguration
                  ? `Elegir opciones para ${product.name}`
                  : `Agregar ${product.name} al carrito`
              }
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{needsConfiguration ? "Elegir" : "Añadir"}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
