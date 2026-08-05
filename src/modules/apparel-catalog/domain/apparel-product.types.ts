export type ApparelSize = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export type ApparelColor = string;

export type ApparelMaterial = string;

export interface SizeGuideEntry {
  size: ApparelSize;
  chestCm?: number;
  waistCm?: number;
  hipCm?: number;
  lengthCm?: number;
}

export interface ApparelVariant {
  id: string;
  size: ApparelSize;
  color: ApparelColor;
  stock: number;
  sku: string;
}

export interface CreateApparelProductInput {
  name: string;
  description: string;
  price: number;
  materials: ApparelMaterial[];
  variants: Omit<ApparelVariant, "id">[];
  sizeGuide: SizeGuideEntry[];
}
