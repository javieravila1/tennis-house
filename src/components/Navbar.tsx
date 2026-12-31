import { BookOpen, Clock, Heart, ShoppingBag } from "lucide-react";
import { TennisHouseLogo } from "./TennisHouseLogo";

interface NavbarProps {
  cartCount: number;
  favoritesCount: number;
  ordersCount: number;
  showFavoritesOnly: boolean;
  onLogoClick: () => void;
  onToggleFavorites: () => void;
  onOpenCart: () => void;
  onOpenInfo: (tab: "envios" | "grip" | "pedidos") => void;
}

export function Navbar({
  cartCount,
  favoritesCount,
  ordersCount,
  showFavoritesOnly,
  onLogoClick,
  onToggleFavorites,
  onOpenCart,
  onOpenInfo,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-chalk/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onLogoClick}
          className="cursor-pointer rounded-lg transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4"
          aria-label="Tennis House — Volver al inicio"
        >
          <TennisHouseLogo size="sm" />
        </button>

        <nav
          className="flex items-center gap-1.5 sm:gap-2"
          aria-label="Acciones principales"
        >
          <button
            type="button"
            onClick={() => onOpenInfo("envios")}
            className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-transparent px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-border hover:bg-surface hover:text-ink sm:inline-flex"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Envíos &amp; Guía</span>
          </button>

          {ordersCount > 0 && (
            <button
              type="button"
              onClick={() => onOpenInfo("pedidos")}
              className="relative inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 text-xs font-medium text-ink transition-colors hover:border-border-strong hover:bg-stone sm:px-3"
              aria-label="Mis pedidos recientes"
              title="Mis pedidos recientes"
            >
              <Clock className="h-3.5 w-3.5 text-court" />
              <span className="hidden md:inline">Pedidos</span>
              <span className="tabular-nums text-[11px] text-muted">
                {ordersCount}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleFavorites}
            className={`relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors ${
              showFavoritesOnly
                ? "border-court bg-court text-chalk"
                : "border-border bg-surface text-ink hover:border-border-strong hover:bg-stone"
            }`}
            aria-label={`Favoritos (${favoritesCount})`}
            aria-pressed={showFavoritesOnly}
            title="Guardados"
          >
            <Heart
              className={`h-4 w-4 ${showFavoritesOnly ? "fill-current" : ""}`}
            />
            {favoritesCount > 0 && (
              <span
                className={`absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold tabular-nums ${
                  showFavoritesOnly ? "bg-volt text-ink" : "bg-clay text-white"
                }`}
              >
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-full bg-court px-3.5 text-xs font-semibold text-chalk transition-colors hover:bg-court-hover sm:px-4"
            aria-label={`Abrir carrito (${cartCount} productos)`}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Carrito</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-volt px-1.5 text-[11px] font-bold text-ink tabular-nums">
              {cartCount}
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
}
