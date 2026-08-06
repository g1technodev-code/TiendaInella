import { apiFetch } from "./client";
import { TechProduct, CreateTechProductInput } from "../types/tech";

export function getTechProducts(): Promise<TechProduct[]> {
  return apiFetch<TechProduct[]>("/tech-products");
}

export function getTechProductById(id: string): Promise<TechProduct> {
  return apiFetch<TechProduct>(`/tech-products/${id}`);
}

export function createTechProduct(input: CreateTechProductInput, token: string): Promise<TechProduct> {
  return apiFetch<TechProduct>("/tech-products", { method: "POST", body: input, token });
}

export function updateTechProduct(
  id: string,
  input: Partial<CreateTechProductInput>,
  token: string
): Promise<TechProduct> {
  return apiFetch<TechProduct>(`/tech-products/${id}`, { method: "PUT", body: input, token });
}

export function deleteTechProduct(id: string, token: string): Promise<void> {
  return apiFetch<void>(`/tech-products/${id}`, { method: "DELETE", token });
}
