export type CategoryId =
  | "todos"
  | "raquetas"
  | "grips"
  | "pelotas"
  | "antivibradores"
  | "protectores"
  | "munequeras"
  | "forros";

export interface Category {
  id: CategoryId;
  label: string;
  shortLabel: string;
}

export interface OptionChoice {
  id: string;
  label: string;
  hex?: string;
  priceDelta?: number;
  image?: string;
  imageFit?: "cover" | "contain";
}

export interface OptionGroup {
  id: string;
  name: string;
  type: "swatch" | "pill";
  choices: OptionChoice[];
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Exclude<CategoryId, "todos">;
  price: number;
  compareAtPrice?: number;
  shortDesc: string;
  description: string;
  image: string;
  imageFit?: "cover" | "contain";
  gallery?: string[];
  badge?: string;
  inStock: boolean;
  featured?: boolean;
  optionGroups: OptionGroup[];
  specs: ProductSpec[];
  tags: string[];
}

export interface CartItem {
  key: string;
  productId: string;
  quantity: number;
  selectedOptions: Record<string, string>;
}

export interface PromoCode {
  code: string;
  description: string;
  type: "percent" | "fixed";
  value: number;
  minSubtotal?: number;
}

export type DeliveryMethod = "domicilio" | "retiro";

export type PaymentMethod =
  | "Transferencia bancaria"
  | "Efectivo contra entrega"
  | "Tarjeta / Link de pago";

export interface CheckoutForm {
  customerName: string;
  phone: string;
  deliveryMethod: DeliveryMethod;
  address: string;
  city: string;
  paymentMethod: PaymentMethod;
  notes: string;
}

export interface OrderRecordItem {
  productId: string;
  name: string;
  variantLabel: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface OrderRecord {
  ref: string;
  createdAt: string;
  items: OrderRecordItem[];
  subtotal: number;
  discount: number;
  promoCode: string | null;
  shipping: number;
  total: number;
  deliveryMethod: DeliveryMethod;
  customerName: string;
  address: string;
  city: string;
  paymentMethod: PaymentMethod;
  notes: string;
  message: string;
}

export interface StoreConfig {
  name: string;
  handle: string;
  tagline: string;
  bio: string;
  whatsappNumber: string;
  instagramUrl: string;
  location: string;
  schedule: string;
  currency: {
    code: string;
    symbol: string;
    locale: string;
  };
  shipping: {
    standardFee: number;
    freeThreshold: number;
    estimatedDays: string;
    pickupPoint: string;
  };
  promoCodes: PromoCode[];
  paymentMethods: PaymentMethod[];
}
