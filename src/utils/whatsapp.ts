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
  subtotal: number;
  discount: number;
  promoCode: string | null;
  shipping: number;
  total: number;
  form: CheckoutForm;
}

export function buildOrderMessage(params: BuildOrderMessageParams): string {
  const { ref, items, subtotal, discount, promoCode, shipping, total, form } =
    params;

  const lines: string[] = [
    `*Nuevo pedido — ${STORE_CONFIG.name}*`,
    `Ref: ${ref}`,
    "",
    "*Productos:*",
  ];

  for (const item of items) {
    const variantPart = item.variantLabel ? ` (${item.variantLabel})` : "";
    lines.push(
      `• ${item.quantity}x ${item.name}${variantPart} — ${formatPrice(item.lineTotal)}`,
    );
  }

  lines.push("");
  lines.push(`Subtotal: ${formatPrice(subtotal)}`);

  if (discount > 0 && promoCode) {
    lines.push(`Descuento (${promoCode}): -${formatPrice(discount)}`);
  }

  if (form.deliveryMethod === "retiro") {
    lines.push("Entrega: Retiro en club / tienda ($0)");
  } else {
    lines.push(
      `Envío a domicilio: ${shipping === 0 ? "Gratis" : formatPrice(shipping)}`,
    );
  }

  lines.push(`*Total estimado: ${formatPrice(total)}*`);
  lines.push("");
  lines.push("*Datos del cliente:*");
  lines.push(`Nombre: ${form.customerName.trim()}`);

  if (form.phone.trim()) {
    lines.push(`Teléfono: ${form.phone.trim()}`);
  }

  if (form.deliveryMethod === "domicilio") {
    const locationParts = [form.address.trim(), form.city.trim()]
      .filter(Boolean)
      .join(", ");
    lines.push(`Dirección: ${locationParts}`);
  } else {
    lines.push(`Punto de retiro: ${STORE_CONFIG.shipping.pickupPoint}`);
  }

  lines.push(`Pago: ${form.paymentMethod}`);

  if (form.notes.trim()) {
    lines.push(`Notas: ${form.notes.trim()}`);
  }

  lines.push("");
  lines.push("Quedo atento a la confirmación. ¡Gracias!");

  return lines.join("\n");
}

export function buildWhatsAppUrl(phone: string, text: string): string {
  const digits = cleanPhoneNumber(phone);
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function buildDirectWhatsAppUrl(phone: string): string {
  return buildWhatsAppUrl(
    phone,
    `Hola ${STORE_CONFIG.name}, vengo desde Instagram y me gustaría hacer una consulta sobre productos de tenis.`,
  );
}

export function buildProductInquiryUrl(
  phone: string,
  product: Product,
  selectedOptionsLabel: string,
): string {
  const variant = selectedOptionsLabel ? ` (${selectedOptionsLabel})` : "";
  const text = `Hola ${STORE_CONFIG.name}, quiero consultar disponibilidad y detalles de: *${product.name}*${variant}.`;
  return buildWhatsAppUrl(phone, text);
}
