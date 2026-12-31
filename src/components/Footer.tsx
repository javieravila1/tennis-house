import { STORE_CONFIG } from "../config/store";
import { CATEGORIES } from "../data/products";
import type { CategoryId } from "../types/store";
import { buildDirectWhatsAppUrl } from "../utils/whatsapp";
import type { InfoTab } from "./StoreInfoModal";
import { TennisHouseLogo } from "./TennisHouseLogo";

interface FooterProps {
  onSelectCategory: (category: CategoryId) => void;
  onOpenInfo: (tab: InfoTab) => void;
}

export function Footer({ onSelectCategory, onOpenInfo }: FooterProps) {
  return (
    <footer className="arena-court-bg mt-16 border-t-4 border-volt text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TennisHouseLogo size="md" showTagline inverted />
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/70">
              {STORE_CONFIG.tagline}. Arma tu bolso con raquetas, grips,
              antivibradores, pelotas Penn y accesorios reales, y cierra tu
              pedido directo con nosotros por WhatsApp.
            </p>
            <div className="mt-5">
              <a
                href={buildDirectWhatsAppUrl(STORE_CONFIG.whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2.5 rounded-lg bg-volt px-4 font-display text-base font-black uppercase tracking-wider text-arena transition-colors hover:bg-volt-hover"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.88 11.88 0 0 0 5.76 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42Zm-8.46 18.33h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.9 9.88Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                </svg>
                <span>WhatsApp · {STORE_CONFIG.whatsappDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-volt">
              // Equipamiento
            </h3>
            <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2.5 font-display text-lg font-bold uppercase tracking-wide text-white/80">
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
                    className="cursor-pointer transition-colors hover:text-volt"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] font-extrabold uppercase tracking-[0.18em] text-volt">
              // Cancha &amp; Soporte
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-xs font-medium text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo("grip")}
                  className="cursor-pointer transition-colors hover:text-volt"
                >
                  Guía de talla de grip y tensión
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfo("pedidos")}
                  className="cursor-pointer transition-colors hover:text-volt"
                >
                  Historial de mis pedidos
                </button>
              </li>
              <li className="pt-1 font-mono text-[11px] text-white/55">
                {STORE_CONFIG.schedule}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/15 pt-5 font-mono text-[11px] text-white/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {STORE_CONFIG.name.toUpperCase()}. PRO
            SHOP DE TENIS.
          </p>
          <p className="text-volt/85">PEDIDOS 100% VÍA WHATSAPP</p>
        </div>
      </div>
    </footer>
  );
}
