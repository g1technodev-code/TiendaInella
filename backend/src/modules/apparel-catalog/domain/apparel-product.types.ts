import { ApparelSize, ApparelVariant } from "./apparel-variant.entity";

export type ApparelMaterial = string;

export interface SizeGuideEntry {
  size: ApparelSize;
  chestCm?: number;
  waistCm?: number;
  hipCm?: number;
  lengthCm?: number;
}

export interface CreateApparelProductInput {
  name: string;
  description: string;
  price: number;
  materials: ApparelMaterial[];
  variants: Omit<ApparelVariant, "id" | "productId" | "createdAt" | "updatedAt">[];
  sizeGuide: SizeGuideEntry[];
  images: string[];
}
