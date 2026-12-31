import { Clock, Heart, Ruler, ShoppingBag } from "lucide-react";
import type { InfoTab } from "./StoreInfoModal";
import { TennisHouseLogo } from "./TennisHouseLogo";

interface NavbarProps {
  cartCount: number;
  favoritesCount: number;
  ordersCount: number;
  showFavoritesOnly: boolean;
  onLogoClick: () => void;
  onToggleFavorites: () => void;
  onOpenCart: () => void;
  onOpenInfo: (tab: InfoTab) => void;
}

const TICKER_ITEMS = [
  "TENNIS HOUSE PRO SHOP",
  "PEDIDOS DIRECTOS POR WHATSAPP",
  "RAQUETAS · GRIPS · ANTIVIBRADORES · PELOTAS PENN",
  "MUÑEQUERAS · PROTECTORES · FORROS",
  "EQUIPAMIENTO LISTO PARA PARTIDO",
];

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
    <header className="sticky top-0 z-40">
      {/* Live Court Ticker Tape */}
      <div className="overflow-hidden border-b border-volt/25 bg-[#040B07] py-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-volt">
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={idx} className="mx-5 inline-flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-volt" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Main Night-Session Stadium Bar */}
      <div className="border-b-2 border-volt/30 bg-arena/95 text-white backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onLogoClick}
            className="cursor-pointer rounded-md transition-opacity hover:opacity-90"
            aria-label="Tennis House — Volver al inicio"
          >
            <TennisHouseLogo size="sm" inverted />
          </button>

          <nav
            className="flex items-center gap-1.5 sm:gap-2.5"
            aria-label="Controles de cancha"
          >
            <button
              type="button"
              onClick={() => onOpenInfo("grip")}
              className="hidden cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-white/85 transition-all hover:border-volt/50 hover:bg-white/10 hover:text-volt sm:inline-flex"
            >
              <Ruler className="h-3.5 w-3.5 text-volt" />
              <span>Guía Grip</span>
            </button>

            {ordersCount > 0 && (
              <button
                type="button"
                onClick={() => onOpenInfo("pedidos")}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 font-mono text-[11px] font-bold uppercase text-white transition-all hover:border-volt/50 hover:text-volt sm:px-3"
                aria-label="Mis pedidos enviados"
                title="Mis pedidos enviados"
              >
                <Clock className="h-3.5 w-3.5 text-volt" />
                <span className="hidden md:inline">Pedidos</span>
                <span className="tabular-nums text-volt">{ordersCount}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onToggleFavorites}
              className={`relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border transition-all ${
                showFavoritesOnly
                  ? "border-clay bg-clay text-white"
                  : "border-white/15 bg-white/5 text-white hover:border-volt/50 hover:text-volt"
              }`}
              aria-label={`Guardados (${favoritesCount})`}
              aria-pressed={showFavoritesOnly}
              title="Artículos guardados"
            >
              <Heart
                className={`h-4 w-4 ${showFavoritesOnly ? "fill-current" : ""}`}
              />
              {favoritesCount > 0 && (
                <span
                  className={`absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-sm px-1 font-mono text-[10px] font-extrabold tabular-nums ${
                    showFavoritesOnly
                      ? "bg-volt text-arena"
                      : "bg-clay text-white"
                  }`}
                >
                  {favoritesCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-volt px-3.5 font-display text-base font-black uppercase tracking-wider text-arena shadow-[0_0_20px_rgba(212,255,0,0.22)] transition-all hover:bg-volt-hover active:translate-y-px sm:px-4"
              aria-label={`Abrir bolso de cancha (${cartCount} artículos)`}
            >
              <ShoppingBag className="h-4 w-4 stroke-[2.5]" />
              <span>Bolso</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-sm bg-arena px-1.5 font-mono text-xs font-extrabold text-volt tabular-nums">
                {cartCount}
              </span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
