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

export interface CheckoutForm {
  customerName: string;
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
  total: number;
  customerName: string;
  notes: string;
  message: string;
}

export interface StoreConfig {
  name: string;
  tagline: string;
  bio: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  schedule: string;
  currency: {
    code: string;
    symbol: string;
    locale: string;
  };
}
