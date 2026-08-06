export type ApparelSize = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export type ApparelGender = "MALE" | "FEMALE" | "UNISEX" | "KIDS";

export interface ApparelAttributes {
  size: ApparelSize;
  color: string;
  hexColor: string;
  composition: string;
  gender: ApparelGender;
}

export interface ApparelVariant {
  id: string;
  productId: string;
  sku: string;
  attributes: ApparelAttributes;
  price: number;
  stock: number;
  createdAt: string;
  updatedAt: string;
}

export interface SizeGuideEntry {
  size: ApparelSize;
  chestCm?: number;
  waistCm?: number;
  hipCm?: number;
  lengthCm?: number;
}

export interface ApparelProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  materials: string[];
  variants: ApparelVariant[];
  sizeGuide: SizeGuideEntry[];
  images: string[];
  createdAt: string;
  updatedAt: string;
}

export type ApparelVariantInput = Omit<ApparelVariant, "id" | "productId" | "createdAt" | "updatedAt">;

export interface CreateApparelProductInput {
  name: string;
  description: string;
  price: number;
  materials: string[];
  sizeGuide: SizeGuideEntry[];
  images: string[];
  variants: ApparelVariantInput[];
}
