export type IPhoneStorage = "64GB" | "128GB" | "256GB" | "512GB" | "1TB";

export type IPhoneCondition = "NEW" | "GRADE_A" | "GRADE_B" | "GRADE_C";

export interface IPhoneAttributes {
  storage: IPhoneStorage;
  color: string;
  condition: IPhoneCondition;
  batteryHealthPercentage: number;
  includesBox: boolean;
  warrantyMonths: number;
}

export interface IPhoneVariant {
  id: string;
  productId: string;
  sku: string;
  imei: string;
  attributes: IPhoneAttributes;
  price: number;
  stock: number;
  createdAt: string;
  updatedAt: string;
}

export interface TechProduct {
  id: string;
  name: string;
  description: string;
  model: string;
  price: number;
  variants: IPhoneVariant[];
  images: string[];
  createdAt: string;
  updatedAt: string;
}

export type IPhoneVariantInput = Omit<IPhoneVariant, "id" | "productId" | "createdAt" | "updatedAt">;

export interface CreateTechProductInput {
  name: string;
  description: string;
  model: string;
  price: number;
  images: string[];
  variants: IPhoneVariantInput[];
}
