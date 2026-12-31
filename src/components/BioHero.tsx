import { ArrowDownRight, ArrowUpRight, Ruler, Share2 } from "lucide-react";
import { STORE_CONFIG } from "../config/store";
import { getProductById } from "../data/products";
import type { Product } from "../types/store";
import { formatPrice } from "../utils/format";
import { buildDirectWhatsAppUrl, getTennisScore } from "../utils/whatsapp";
import type { InfoTab } from "./StoreInfoModal";

interface BioHeroProps {
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
  onOpenProduct: (product: Product) => void;
  onOpenInfo: (tab: InfoTab) => void;
  onShareStore: () => void;
  onExploreCatalog: () => void;
}

export function BioHero({
  cartCount,
  cartSubtotal,
  onOpenCart,
  onOpenProduct,
  onOpenInfo,
  onShareStore,
  onExploreCatalog,
}: BioHeroProps) {
  const directWhatsApp = buildDirectWhatsAppUrl(STORE_CONFIG.whatsappNumber);
  const score = getTennisScore(cartCount);

  const heroRacket = getProductById("raqueta-salywee");
  const heroBalls = getProductById("pelotas-penn-championship");
  const heroDampeners = getProductById("dampener-head");

  return (
    <section className="arena-court-bg relative overflow-hidden border-b-4 border-volt text-white">
      {/* Architectural Overhead Tennis Court Blueprint SVG */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.11]"
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {/* Outer Doubles Sidelines & Baselines */}
        <rect
          x="60"
          y="44"
          width="1320"
          height="672"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        {/* Singles Sidelines */}
        <line
          x1="60"
          y1="126"
          x2="1380"
          y2="126"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <line
          x1="60"
          y1="634"
          x2="1380"
          y2="634"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        {/* Service Lines */}
        <line
          x1="380"
          y1="126"
          x2="380"
          y2="634"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <line
          x1="1060"
          y1="126"
          x2="1060"
          y2="634"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        {/* Center Service Line */}
        <line
          x1="380"
          y1="380"
          x2="1060"
          y2="380"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        {/* Center Net Line (Optic Volt) */}
        <line
          x1="720"
          y1="20"
          x2="720"
          y2="740"
          stroke="#D4FF00"
          strokeWidth="3"
          strokeDasharray="8 6"
        />
        {/* Baseline Center Marks */}
        <line
          x1="60"
          y1="380"
          x2="86"
          y2="380"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <line
          x1="1354"
          y1="380"
          x2="1380"
          y2="380"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
      </svg>

      <div className="relative mx-auto max-w-6xl px-4 pb-10 pt-7 sm:px-6 sm:pb-14 sm:pt-11 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Arena Headline + Live Match Scoreboard + WhatsApp Trigger */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-md border border-volt/35 bg-volt/10 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-volt">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-volt opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-volt" />
              </span>
              <span>CANCHA CENTRAL · VENTA EXCLUSIVA POR WHATSAPP</span>
            </div>

            <h1 className="mt-4 font-display text-5xl font-black uppercase italic leading-[0.92] tracking-[-0.01em] text-white sm:text-6xl lg:text-[68px]">
              EQUIPAMIENTO REAL
              <span className="block text-volt">PARA DOMINAR EL SET.</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-[15px]">
              {STORE_CONFIG.bio}
            </p>

            {/* LIVE GRAND SLAM MATCH SCOREBOARD */}
            <div className="mt-6 max-w-xl overflow-hidden rounded-xl border-2 border-white/15 bg-[#040B08]/90 shadow-2xl backdrop-blur-sm">
              <div className="net-mesh flex items-center justify-between border-b border-white/10 px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
                <span>COURT #01 · MARCADOR EN VIVO</span>
                <span className="text-volt">{score.label}</span>
              </div>

              <div className="divide-y divide-white/10 font-mono text-xs">
                {/* Player 1: Tennis House */}
                <div className="grid grid-cols-12 items-center px-3.5 py-2.5">
                  <div className="col-span-6 flex items-center gap-2 font-bold uppercase tracking-wider text-white sm:col-span-7">
                    <span className="h-2 w-2 rounded-full bg-volt" />
                    <span className="truncate">TENNIS HOUSE PRO</span>
                  </div>
                  <div className="col-span-2 text-center font-bold text-white/60">
                    6
                  </div>
                  <div className="col-span-2 text-center font-bold text-white/60">
                    6
                  </div>
                  <div className="col-span-2 text-right font-extrabold text-white sm:col-span-1 sm:text-center">
                    40
                  </div>
                </div>

                {/* Player 2: Shopper's Bag */}
                <button
                  type="button"
                  onClick={cartCount > 0 ? onOpenCart : onExploreCatalog}
                  className="grid w-full cursor-pointer grid-cols-12 items-center bg-white/[0.03] px-3.5 py-2.5 text-left transition-colors hover:bg-volt/10"
                >
                  <div className="col-span-6 flex items-center gap-2 font-bold uppercase tracking-wider text-volt sm:col-span-7">
                    <span className="text-[10px] text-white/45">▸</span>
                    <span className="truncate">
                      TU BOLSO ({cartCount} {cartCount === 1 ? "ITEM" : "ITEMS"}
                      )
                    </span>
                  </div>
                  <div className="col-span-4 text-center font-bold text-white/80 tabular-nums">
                    {cartCount > 0 ? formatPrice(cartSubtotal) : "$0"}
                  </div>
                  <div className="col-span-2 flex justify-end sm:col-span-1 sm:justify-center">
                    <span className="inline-flex min-w-8 items-center justify-center rounded bg-volt px-1.5 py-0.5 font-mono text-xs font-extrabold text-arena tabular-nums">
                      {score.points}
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Action Triggers — 100% WhatsApp & Catalog (Zero Instagram / Zero Shipping) */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={directWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2.5 rounded-lg bg-volt px-5 font-display text-lg font-black uppercase tracking-wider text-arena shadow-[0_0_25px_rgba(212,255,0,0.28)] transition-all hover:-translate-y-0.5 hover:bg-volt-hover"
              >
                <svg
                  className="h-4 w-4 shrink-0 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42Zm-8.46 18.33h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.9 9.88Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                </svg>
                <span>Hablar por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-lg border-2 border-white/25 bg-white/5 px-5 font-display text-lg font-extrabold uppercase tracking-wider text-white transition-all hover:border-volt hover:bg-white/10 hover:text-volt"
              >
                <span>Explorar Catálogo</span>
                <ArrowDownRight className="h-4 w-4 text-volt" />
              </button>

              <button
                type="button"
                onClick={() => onOpenInfo("grip")}
                className="inline-flex h-12 cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 font-mono text-xs font-bold uppercase tracking-wider text-white/80 transition-colors hover:border-volt/50 hover:text-volt sm:hidden"
              >
                <Ruler className="h-3.5 w-3.5 text-volt" />
                <span>Guía Grip</span>
              </button>

              <button
                type="button"
                onClick={onShareStore}
                className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-volt/50 hover:text-volt"
                aria-label="Compartir tienda"
                title="Compartir enlace de la tienda"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Pro-Shop Locker Bento (Real Inventory Above the Fold) */}
          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {heroRacket && (
              <button
                type="button"
                onClick={() => onOpenProduct(heroRacket)}
                className="group relative col-span-2 flex cursor-pointer items-end overflow-hidden rounded-2xl border-2 border-white/20 bg-[#0C2217] text-left transition-all hover:border-volt"
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={heroRacket.image}
                    alt={heroRacket.name}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#040B08] via-[#040B08]/35 to-transparent" />
                <span className="absolute left-3 top-3 rounded bg-volt px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-arena">
                  RAQUETA EN STOCK · ENCORDADA
                </span>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <div>
                    <p className="font-display text-2xl font-black uppercase italic leading-none text-white sm:text-3xl">
                      {heroRacket.name}
                    </p>
                    <p className="mt-1 font-mono text-sm font-extrabold text-volt tabular-nums">
                      {formatPrice(heroRacket.price)}
                    </p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-volt text-arena transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
                  </span>
                </div>
              </button>
            )}

            {heroBalls && (
              <button
                type="button"
                onClick={() => onOpenProduct(heroBalls)}
                className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border-2 border-white/15 bg-white p-3 text-left text-ink transition-all hover:border-volt"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded bg-arena px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-volt">
                    PENN X3
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </div>
                <div className="my-2 aspect-square w-full overflow-hidden">
                  <img
                    src={heroBalls.image}
                    alt={heroBalls.name}
                    className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div>
                  <p className="truncate font-display text-base font-extrabold uppercase leading-tight">
                    Pelotas Penn x3
                  </p>
                  <p className="font-mono text-xs font-extrabold text-court tabular-nums">
                    {formatPrice(heroBalls.price)}
                  </p>
                </div>
              </button>
            )}

            {heroDampeners && (
              <button
                type="button"
                onClick={() => onOpenProduct(heroDampeners)}
                className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border-2 border-white/15 bg-white p-3 text-left text-ink transition-all hover:border-volt"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded bg-volt px-1.5 py-0.5 font-mono text-[9px] font-extrabold uppercase tracking-wider text-arena">
                    6 COLORES
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                </div>
                <div className="my-2 aspect-square w-full overflow-hidden">
                  <img
                    src={heroDampeners.image}
                    alt={heroDampeners.name}
                    className="h-full w-full object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div>
                  <p className="truncate font-display text-base font-extrabold uppercase leading-tight">
                    Antivibrador HEAD
                  </p>
                  <p className="font-mono text-xs font-extrabold text-court tabular-nums">
                    {formatPrice(heroDampeners.price)}
                  </p>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
