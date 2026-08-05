import { apiFetch } from "./client";
import { ApparelProduct } from "../types/apparel";

export function getApparelProducts(): Promise<ApparelProduct[]> {
  return apiFetch<ApparelProduct[]>("/apparel-products");
}

export function getApparelProductById(id: string): Promise<ApparelProduct> {
  return apiFetch<ApparelProduct>(`/apparel-products/${id}`);
}
