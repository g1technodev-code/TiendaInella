import { iPhoneVariant } from "./iphone-variant.entity";

export interface CreateTechProductInput {
  name: string;
  description: string;
  model: string; // e.g. "iPhone 15 Pro"
  price: number;
  variants: Omit<iPhoneVariant, "id" | "productId" | "createdAt" | "updatedAt">[];
  images: string[];
}
