import { ApparelProduct, ApparelVariant } from "./types/apparel";
import { TechProduct, IPhoneVariant } from "./types/tech";

const conditionLabels: Record<string, string> = {
  NEW: "Nuevo",
  GRADE_A: "Grado A",
  GRADE_B: "Grado B",
  GRADE_C: "Grado C",
};

export function priceRange(variants: { price: number }[], fallback: number): { min: number; max: number } {
  if (variants.length === 0) return { min: fallback, max: fallback };
  const prices = variants.map((v) => v.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function isProductInStock(variants: { stock: number }[]): boolean {
  return variants.some((v) => v.stock > 0);
}

export function apparelVariantLabel(variant: ApparelVariant): string {
  return `${variant.attributes.size} · ${variant.attributes.color}`;
}

export function techVariantLabel(variant: IPhoneVariant): string {
  return `${variant.attributes.storage} · ${variant.attributes.color} · ${conditionLabels[variant.attributes.condition] ?? variant.attributes.condition}`;
}

export interface ProductSummary {
  id: string;
  type: "apparel" | "tech";
  name: string;
  subtitle: string;
  priceFrom: number;
  inStock: boolean;
  swatchColor: string;
  imageUrl?: string;
}

export function apparelToSummary(product: ApparelProduct): ProductSummary {
  return {
    id: product.id,
    type: "apparel",
    name: product.name,
    subtitle: "Ropa",
    priceFrom: priceRange(product.variants, product.price).min,
    inStock: isProductInStock(product.variants),
    swatchColor: product.variants[0]?.attributes.hexColor ?? "#8b5cf6",
    imageUrl: product.images[0],
  };
}

export function techToSummary(product: TechProduct): ProductSummary {
  return {
    id: product.id,
    type: "tech",
    name: product.name,
    subtitle: product.model,
    priceFrom: priceRange(product.variants, product.price).min,
    inStock: isProductInStock(product.variants),
    swatchColor: "#111827",
    imageUrl: product.images[0],
  };
}
