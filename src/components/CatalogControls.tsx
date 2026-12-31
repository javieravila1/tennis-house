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

function CategoryTennisIcon({ id }: { id: CategoryId }) {
  switch (id) {
    case "raquetas":
      return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none">
          <ellipse
            cx="12"
            cy="8"
            rx="5.2"
            ry="6.2"
            transform="rotate(35 12 8)"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <line
            x1="8.2"
            y1="11.8"
            x2="3"
            y2="17"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "grips":
      return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none">
          <circle
            cx="10"
            cy="10"
            r="6.5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle
            cx="10"
            cy="10"
            r="2.6"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "pelotas":
      return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none">
          <circle
            cx="10"
            cy="10"
            r="6.8"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M5.4 6.2C7.8 8 7.8 12 5.4 13.8M14.6 6.2C12.2 8 12.2 12 14.6 13.8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "antivibradores":
      return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none">
          <circle
            cx="10"
            cy="10"
            r="6"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M7.5 10h5M10 7.5v5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "protectores":
      return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none">
          <path
            d="M4.5 13.5C4.5 7.8 7 5 10 5s5.5 2.8 5.5 8.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "munequeras":
      return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none">
          <rect
            x="5"
            y="4"
            width="10"
            height="12"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <line
            x1="5"
            y1="10"
            x2="15"
            y2="10"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "forros":
      return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none">
          <path
            d="M6 15.5L8 6.5C8.5 4.5 11.5 4.5 12 6.5L14 15.5H6Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="none">
          <rect
            x="3.5"
            y="4.5"
            width="13"
            height="11"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <line
            x1="10"
            y1="4.5"
            x2="10"
            y2="15.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
  }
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
      {/* Search & Telemetry Sort Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar Wilson, HEAD, Penn, Salywee, grips..."
            className="h-11 w-full rounded-lg border-2 border-ink/15 bg-surface pl-10 pr-10 text-sm font-medium text-ink placeholder:text-subtle transition-colors focus:border-ink focus:outline-none"
            aria-label="Buscar equipamiento de tenis"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-stone hover:text-ink"
              aria-label="Limpiar búsqueda"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="rounded-md bg-ink/8 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink tabular-nums">
            {String(resultsCount).padStart(2, "0")}{" "}
            {resultsCount === 1 ? "ARTÍCULO" : "ARTÍCULOS"}
          </span>

          <div className="relative inline-flex items-center">
            <ArrowUpDown
              className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-ink"
              aria-hidden="true"
            />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Ordenar equipamiento"
              className="h-11 cursor-pointer appearance-none rounded-lg border-2 border-ink/15 bg-surface pl-8 pr-8 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-ink focus:border-ink focus:outline-none"
            >
              <option value="featured">Destacados</option>
              <option value="price-asc">Menor precio</option>
              <option value="price-desc">Mayor precio</option>
              <option value="name-asc">Nombre A–Z</option>
            </select>
            <span className="pointer-events-none absolute right-3 text-[10px] text-ink">
              ▾
            </span>
          </div>
        </div>
      </div>

      {/* Court-Zone Equipment Tabs */}
      <div
        className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        role="tablist"
        aria-label="Categorías de tenis"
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
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border-2 px-3.5 py-2 font-display text-base font-extrabold uppercase tracking-wider transition-all ${
                isActive
                  ? "border-arena bg-arena text-white shadow-[3px_3px_0px_#D4FF00]"
                  : "border-ink/15 bg-surface text-ink hover:border-ink"
              }`}
            >
              <span className={isActive ? "text-volt" : "text-court"}>
                <CategoryTennisIcon id={category.id} />
              </span>
              <span>{category.shortLabel}</span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-extrabold tabular-nums ${
                  isActive ? "bg-volt text-arena" : "bg-concrete text-muted"
                }`}
              >
                {String(count).padStart(2, "0")}
              </span>
            </button>
          );
        })}

        {favoritesCount > 0 && (
          <button
            type="button"
            onClick={onToggleFavorites}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border-2 px-3.5 py-2 font-display text-base font-extrabold uppercase tracking-wider transition-all ${
              showFavoritesOnly
                ? "border-clay bg-clay text-white shadow-[3px_3px_0px_#07140E]"
                : "border-clay/35 bg-surface text-ink hover:border-clay"
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${
                showFavoritesOnly ? "fill-current" : "text-clay"
              }`}
            />
            <span>Guardados</span>
            <span
              className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-extrabold tabular-nums ${
                showFavoritesOnly
                  ? "bg-white text-clay"
                  : "bg-clay-soft text-clay"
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
