import { apiFetch } from "./client";
import { TechProduct } from "../types/tech";

export function getTechProducts(): Promise<TechProduct[]> {
  return apiFetch<TechProduct[]>("/tech-products");
}

export function getTechProductById(id: string): Promise<TechProduct> {
  return apiFetch<TechProduct>(`/tech-products/${id}`);
}
