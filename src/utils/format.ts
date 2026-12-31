import { STORE_CONFIG } from "../config/store";
import type { Product } from "../types/store";

export function formatPrice(amount: number): string {
  const { code, locale, symbol } = STORE_CONFIG.currency;
  if (code === "COP") {
    const formatted = Math.round(amount).toLocaleString(locale, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
    return `${symbol}${formatted}`;
  }
  const hasDecimals = Math.abs(amount % 1) > 0.001;
  const formatted = amount.toLocaleString(locale, {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  });
  return `${symbol}${formatted}`;
}

export function resolveProductImage(
  product: Product,
  selectedOptions: Record<string, string>,
): { src: string; fit: "cover" | "contain" } {
  for (const group of product.optionGroups) {
    const selectedId = selectedOptions[group.id];
    const choice = group.choices.find((c) => c.id === selectedId);
    if (choice?.image) {
      return {
        src: choice.image,
        fit: choice.imageFit ?? product.imageFit ?? "cover",
      };
    }
  }
  return { src: product.image, fit: product.imageFit ?? "cover" };
}

export function getDefaultOptions(product: Product): Record<string, string> {
  const defaults: Record<string, string> = {};
  for (const group of product.optionGroups) {
    if (group.choices.length > 0) {
      defaults[group.id] = group.choices[0].id;
    }
  }
  return defaults;
}

export function calculateUnitPrice(
  product: Product,
  selectedOptions: Record<string, string>,
): number {
  let price = product.price;
  for (const group of product.optionGroups) {
    const selectedId = selectedOptions[group.id];
    const choice = group.choices.find((c) => c.id === selectedId);
    if (choice?.priceDelta) {
      price += choice.priceDelta;
    }
  }
  return Math.round(price * 100) / 100;
}

export function buildCartKey(
  productId: string,
  selectedOptions: Record<string, string>,
): string {
  const sortedEntries = Object.entries(selectedOptions).sort(([a], [b]) =>
    a.localeCompare(b),
  );
  const suffix = sortedEntries.map(([k, v]) => `${k}=${v}`).join("|");
  return suffix ? `${productId}__${suffix}` : productId;
}

export function formatSelectedOptions(
  product: Product,
  selectedOptions: Record<string, string>,
): string {
  const labels: string[] = [];
  for (const group of product.optionGroups) {
    const selectedId = selectedOptions[group.id];
    const choice = group.choices.find((c) => c.id === selectedId);
    if (choice) {
      labels.push(choice.label);
    }
  }
  return labels.join(" · ");
}
