import type { StoreConfig } from "../types/store";

/**
 * CONFIGURACIÓN CENTRAL DE TENNIS HOUSE
 * Edita únicamente este archivo para personalizar tu tienda,
 * número de WhatsApp, Instagram, moneda, envíos y cupones.
 */
export const STORE_CONFIG: StoreConfig = {
  name: "Tennis House",
  handle: "@tennishouse.club",
  tagline: "Equipamiento & Accesorios de Tenis",
  bio: "Curaduría minimalista para dentro y fuera de la cancha. Arma tu carrito y envíanos tu pedido directo por WhatsApp en un clic.",

  // Reemplaza por tu número de WhatsApp con código de país (solo dígitos, sin + ni espacios)
  // Ejemplo Colombia: '573001234567' | México: '5215512345678' | España: '346001234567'
  whatsappNumber: "573053611201",

  // URL completa de tu perfil de Instagram
  instagramUrl: "https://instagram.com/",

  location: "Envíos nacionales · Retiro en Club",
  schedule: "Lun – Sáb · 9:00 a 19:00",

  currency: {
    code: "COP",
    symbol: "$",
    locale: "es-CO",
  },

  shipping: {
    standardFee: 10000,
    freeThreshold: 150000,
    estimatedDays: "24–48 h hábiles",
    pickupPoint: "Tennis House Showroom · Recepción del Club (sin costo)",
  },

  // Códigos de descuento activos en el carrito
  promoCodes: [
    {
      code: "TENNIS10",
      description: "10% de descuento en toda la tienda",
      type: "percent",
      value: 10,
    },
    {
      code: "MATCHPOINT",
      description: "$20.000 de descuento en compras desde $180.000",
      type: "fixed",
      value: 20000,
      minSubtotal: 180000,
    },
  ],

  paymentMethods: [
    "Transferencia bancaria",
    "Efectivo contra entrega",
    "Tarjeta / Link de pago",
  ],
};
