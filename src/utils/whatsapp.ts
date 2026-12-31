import { STORE_CONFIG } from "../config/store";
import type { CheckoutForm, OrderRecordItem, Product } from "../types/store";
import { formatPrice } from "./format";

export function cleanPhoneNumber(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function generateOrderRef(): string {
  const chars = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  let code = "";
  for (let i = 0; i < 4; i += 1) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `TH-${code}`;
}

export interface BuildOrderMessageParams {
  ref: string;
  items: OrderRecordItem[];
  total: number;
  form: CheckoutForm;
}

export function buildOrderMessage(params: BuildOrderMessageParams): string {
  const { ref, items, total, form } = params;

  const lines: string[] = [
    `🎾 *PEDIDO — ${STORE_CONFIG.name.toUpperCase()}*`,
    `Ref: ${ref}`,
    "",
    "*Bolso seleccionado:*",
  ];

  for (const item of items) {
    const variantPart = item.variantLabel ? ` [${item.variantLabel}]` : "";
    lines.push(
      `• ${item.quantity}x ${item.name}${variantPart} — ${formatPrice(item.lineTotal)}`,
    );
  }

  lines.push("");
  lines.push(`*TOTAL: ${formatPrice(total)}*`);

  const cleanName = (form.customerName ?? "").trim();
  const cleanNotes = (form.notes ?? "").trim();

  if (cleanName || cleanNotes) {
    lines.push("");
    if (cleanName) {
      lines.push(`Jugador / Cliente: ${cleanName}`);
    }
    if (cleanNotes) {
      lines.push(`Nota: ${cleanNotes}`);
    }
  }

  lines.push("");
  lines.push(
    "Hola Tennis House, quiero pedir estos artículos y coordinar entrega y pago por acá.",
  );

  return lines.join("\n");
}

export function buildWhatsAppUrl(phone: string, text: string): string {
  const digits = cleanPhoneNumber(phone);
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function buildDirectWhatsAppUrl(phone: string): string {
  return buildWhatsAppUrl(
    phone,
    `Hola ${STORE_CONFIG.name}, quiero consultar por equipamiento y accesorios de tenis disponibles.`,
  );
}

export function buildProductInquiryUrl(
  phone: string,
  product: Product,
  selectedOptionsLabel: string,
): string {
  const variant = selectedOptionsLabel ? ` (${selectedOptionsLabel})` : "";
  const text = `Hola ${STORE_CONFIG.name}, quiero consultar disponibilidad de: *${product.name}*${variant} (${formatPrice(product.price)}).`;
  return buildWhatsAppUrl(phone, text);
}

/**
 * Convierte la cantidad de artículos en marcador real de tenis (00, 15, 30, 40, AD)
 */
export function getTennisScore(itemCount: number): {
  points: string;
  label: string;
} {
  if (itemCount <= 0) return { points: "00", label: "LOVE · LISTO PARA SACAR" };
  if (itemCount === 1) return { points: "15", label: "PRIMER PUNTO EN CANCHA" };
  if (itemCount === 2) return { points: "30", label: "ENTRANDO EN RITMO" };
  if (itemCount === 3) return { points: "40", label: "TRIPLE MATCH POINT" };
  return { points: "AD", label: "VENTAJA · SET COMPLETO" };
}
