import { ArrowUpDown, Heart, Search, X } from "lucide-react";
import { CATEGORIES } from "../data/products";
import type { CategoryId } from "../types/store";

export type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

interface CatalogControlsProps {
  selectedCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  categoryCounts: Record<CategoryId, number>;
  favoritesCount: number;
  showFavoritesOnly: boolean;
  onToggleFavorites: () => void;
  resultsCount: number;
}

export function CatalogControls({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  categoryCounts,
  favoritesCount,
  showFavoritesOnly,
  onToggleFavorites,
  resultsCount,
}: CatalogControlsProps) {
  return (
    <div className="space-y-4">
      {/* Search & Sort Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar grips, raquetas, pelotas, forros..."
            className="h-11 w-full rounded-full border border-border bg-surface pl-10 pr-10 text-sm text-ink placeholder:text-subtle transition-colors focus:border-court focus:outline-none"
            aria-label="Buscar productos en el catálogo"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-subtle transition-colors hover:bg-stone hover:text-ink"
              aria-label="Limpiar búsqueda"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="text-xs font-medium text-muted tabular-nums">
            {resultsCount} {resultsCount === 1 ? "producto" : "productos"}
          </span>

          <div className="relative inline-flex items-center">
            <ArrowUpDown
              className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-subtle"
              aria-hidden="true"
            />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Ordenar productos"
              className="h-10 cursor-pointer appearance-none rounded-full border border-border bg-surface pl-8 pr-8 text-xs font-medium text-ink transition-colors hover:border-border-strong focus:border-court focus:outline-none"
            >
              <option value="featured">Destacados</option>
              <option value="price-asc">Menor precio</option>
              <option value="price-desc">Mayor precio</option>
              <option value="name-asc">Nombre A–Z</option>
            </select>
            <span className="pointer-events-none absolute right-3 text-[10px] text-subtle">
              ▾
            </span>
          </div>
        </div>
      </div>

      {/* Category Strip */}
      <div
        className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        role="tablist"
        aria-label="Categorías de productos"
      >
        {CATEGORIES.map((category) => {
          const isActive =
            !showFavoritesOnly && selectedCategory === category.id;
          const count = categoryCounts[category.id] ?? 0;

          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(category.id)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                isActive
                  ? "border-court bg-court text-chalk shadow-xs"
                  : "border-border bg-surface text-ink hover:border-border-strong hover:bg-stone"
              }`}
            >
              <span>{category.shortLabel}</span>
              <span
                className={`tabular-nums text-[11px] ${
                  isActive ? "text-volt" : "text-subtle"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}

        {favoritesCount > 0 && (
          <button
            type="button"
            onClick={onToggleFavorites}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
              showFavoritesOnly
                ? "border-clay bg-clay text-white shadow-xs"
                : "border-border bg-surface text-ink hover:border-clay/50 hover:bg-clay-soft"
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${showFavoritesOnly ? "fill-current" : "text-clay"}`}
            />
            <span>Guardados</span>
            <span
              className={`tabular-nums text-[11px] ${
                showFavoritesOnly ? "text-white/90" : "text-subtle"
              }`}
            >
              {favoritesCount}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
