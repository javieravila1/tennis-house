import {
  BadgeCheck,
  BookOpen,
  MessageCircle,
  Share2,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { STORE_CONFIG } from "../config/store";
import { formatPrice } from "../utils/format";
import { buildDirectWhatsAppUrl } from "../utils/whatsapp";
import { TennisHouseLogo } from "./TennisHouseLogo";

interface BioHeroProps {
  onOpenInfo: (tab: "envios" | "grip" | "pedidos") => void;
  onShareStore: () => void;
  onExploreCatalog: () => void;
}

export function BioHero({
  onOpenInfo,
  onShareStore,
  onExploreCatalog,
}: BioHeroProps) {
  const directWhatsApp = buildDirectWhatsAppUrl(STORE_CONFIG.whatsappNumber);

  return (
    <section className="relative overflow-hidden border-b border-border court-grid-bg">
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6 sm:pb-12 sm:pt-10 lg:px-8">
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Left: Instagram Link-in-Bio Identity */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-court/15 bg-surface/90 px-3 py-1 text-[11px] font-medium text-court shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Atendiendo pedidos · Respuesta rápida por WhatsApp</span>
            </div>

            <div className="mt-5 flex items-center gap-3.5">
              <div className="rounded-2xl border border-border bg-surface p-1.5 shadow-sm">
                <TennisHouseLogo size="md" />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted">
              <span className="inline-flex items-center gap-1 font-medium text-ink">
                {STORE_CONFIG.handle}
                <BadgeCheck className="h-4 w-4 fill-court text-white" />
              </span>
              <span aria-hidden="true">·</span>
              <span>{STORE_CONFIG.location}</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] text-ink sm:text-5xl">
              Estética de club,{" "}
              <span className="italic text-court">precisión</span> en cada set.
            </h1>

            <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-muted sm:text-[15px]">
              {STORE_CONFIG.bio}
            </p>

            {/* Quick Link-in-Bio Action Pills */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <a
                href={directWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-court px-4 py-2.5 text-xs font-semibold text-chalk transition-colors hover:bg-court-hover"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp directo</span>
              </a>

              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-border-strong hover:bg-stone"
              >
                <svg
                  className="h-3.5 w-3.5 text-muted"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenInfo("envios")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-border-strong hover:bg-stone"
              >
                <BookOpen className="h-3.5 w-3.5 text-muted" />
                <span>Envíos &amp; Guía</span>
              </button>

              <button
                type="button"
                onClick={onShareStore}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:bg-stone hover:text-ink"
                aria-label="Compartir enlace del catálogo"
                title="Compartir catálogo"
              >
                <Share2 className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Subtle Trust Strip */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 border-t border-border/80 pt-5 sm:grid-cols-3 sm:gap-4">
              <div className="flex items-center gap-2 text-xs text-muted">
                <Truck className="h-4 w-4 shrink-0 text-court" />
                <span>
                  Envío gratis desde{" "}
                  <strong className="font-semibold text-ink">
                    {formatPrice(STORE_CONFIG.shipping.freeThreshold)}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted">
                <Sparkles className="h-4 w-4 shrink-0 text-court" />
                <span>Asesoría de grip y encordado</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted">
                <ShieldCheck className="h-4 w-4 shrink-0 text-court" />
                <span>Pedido confirmado sin registros</span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Court Image Card */}
          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={onExploreCatalog}
              className="group relative block w-full cursor-pointer overflow-hidden rounded-3xl border border-border bg-studio text-left shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}images/hero-court.jpg`}
                  alt="Esquina de cancha verde de tenis con raqueta de carbono y pelotas frescas"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-border bg-surface/95 px-5 py-3.5 backdrop-blur-xs">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-court">
                    Colección Permanente
                  </p>
                  <p className="mt-0.5 font-serif text-lg font-medium text-ink">
                    Cancha &amp; Club · Esenciales seleccionados
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-border bg-chalk px-3 py-1.5 text-[11px] font-semibold text-ink transition-colors group-hover:border-court group-hover:bg-court group-hover:text-chalk">
                  Ver catálogo ↓
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
