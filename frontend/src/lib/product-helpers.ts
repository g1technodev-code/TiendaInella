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
  brand: string;
  priceFrom: number;
  originalPrice?: number;
  discountPercent?: number;
  inStock: boolean;
  swatchColor: string;
  imageUrl?: string;
  rating: number;
  reviewCount: number;
  badge?: "Nuevo" | "Oferta" | "Bestseller";
  variantsCount: number;
}

// Simple hash generator for deterministic rating/reviews per product ID
function getMockRating(id: string) {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = id.charCodeAt(i) + ((hash << 5) - hash);
  }
  const rating = 4.5 + (Math.abs(hash % 5) / 10);
  const reviews = 12 + Math.abs(hash % 88);
  return { rating: Number(rating.toFixed(1)), reviewCount: reviews };
}

export function apparelToSummary(product: ApparelProduct): ProductSummary {
  const minPrice = priceRange(product.variants, product.price).min;
  const { rating, reviewCount } = getMockRating(product.id);
  const isSale = minPrice > 25000;
  const originalPrice = isSale ? Math.round(minPrice * 1.15) : undefined;
  const discountPercent = originalPrice ? 15 : undefined;
  
  return {
    id: product.id,
    type: "apparel",
    name: product.name,
    subtitle: "Ropa",
    brand: "Inella Apparel",
    priceFrom: minPrice,
    originalPrice,
    discountPercent,
    inStock: isProductInStock(product.variants),
    swatchColor: product.variants[0]?.attributes.hexColor ?? "#8b5cf6",
    imageUrl: product.images[0] || "/uploads/buzo-prueba.jpg",
    rating,
    reviewCount,
    badge: isSale ? "Oferta" : "Bestseller",
    variantsCount: product.variants.length,
  };
}

export function techToSummary(product: TechProduct): ProductSummary {
  const minPrice = priceRange(product.variants, product.price).min;
  const { rating, reviewCount } = getMockRating(product.id);
  const isSale = product.model.includes("Pro") || product.model.includes("15");
  const originalPrice = isSale ? Math.round(minPrice * 1.12) : undefined;
  const discountPercent = originalPrice ? 12 : undefined;

  return {
    id: product.id,
    type: "tech",
    name: product.name,
    subtitle: product.model,
    brand: "Apple Tech",
    priceFrom: minPrice,
    originalPrice,
    discountPercent,
    inStock: isProductInStock(product.variants),
    swatchColor: "#111827",
    imageUrl: product.images[0] || "/uploads/iphone-prueba.jpg",
    rating,
    reviewCount,
    badge: isSale ? "Oferta" : "Nuevo",
    variantsCount: product.variants.length,
  };
}
