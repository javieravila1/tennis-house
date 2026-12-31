import { MessageCircle } from "lucide-react";
import { STORE_CONFIG } from "../config/store";
import { CATEGORIES } from "../data/products";
import type { CategoryId } from "../types/store";
import { buildDirectWhatsAppUrl } from "../utils/whatsapp";
import { TennisHouseLogo } from "./TennisHouseLogo";

interface FooterProps {
  onSelectCategory: (category: CategoryId) => void;
  onOpenInfo: (tab: "envios" | "grip" | "pedidos") => void;
}

export function Footer({ onSelectCategory, onOpenInfo }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TennisHouseLogo size="md" showTagline />
            <p className="mt-3.5 max-w-sm text-xs leading-relaxed text-muted">
              {STORE_CONFIG.tagline}. Selecciona tus favoritos, arma tu carrito
              y confirma tu pedido directamente con nuestro equipo por WhatsApp.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-chalk px-3.5 text-xs font-medium text-ink transition-colors hover:border-border-strong hover:bg-stone"
              >
                <svg
                  className="h-3.5 w-3.5"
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
                <span>{STORE_CONFIG.handle}</span>
              </a>
              <a
                href={buildDirectWhatsAppUrl(STORE_CONFIG.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-court px-3.5 text-xs font-semibold text-chalk transition-colors hover:bg-court-hover"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">
              Categorías
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-muted">
              {CATEGORIES.filter((c) => c.id !== "todos").map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      document
                        .getElementById("catalogo")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="cursor-pointer transition-colors hover:text-court"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-subtle">
              Atención
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-muted">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo("envios")}
                  className="cursor-pointer transition-colors hover:text-court"
                >
                  Envíos y medios de pago
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo("grip")}
                  className="cursor-pointer transition-colors hover:text-court"
                >
                  Guía de talla de grip
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo("pedidos")}
                  className="cursor-pointer transition-colors hover:text-court"
                >
                  Mis pedidos recientes
                </button>
              </li>
              <li className="pt-1 text-[11px] text-subtle">
                {STORE_CONFIG.schedule}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-border/80 pt-5 text-[11px] text-subtle sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {STORE_CONFIG.name}. Todos los derechos
            reservados.
          </p>
          <p>Catálogo web conectado a WhatsApp</p>
        </div>
      </div>
    </footer>
  );
}
