import { apiFetch } from "./client";
import { ApparelProduct, CreateApparelProductInput } from "../types/apparel";

export function getApparelProducts(): Promise<ApparelProduct[]> {
  return apiFetch<ApparelProduct[]>("/apparel-products");
}

export function getApparelProductById(id: string): Promise<ApparelProduct> {
  return apiFetch<ApparelProduct>(`/apparel-products/${id}`);
}

export function createApparelProduct(
  input: CreateApparelProductInput,
  token: string
): Promise<ApparelProduct> {
  return apiFetch<ApparelProduct>("/apparel-products", { method: "POST", body: input, token });
}

export function updateApparelProduct(
  id: string,
  input: Partial<CreateApparelProductInput>,
  token: string
): Promise<ApparelProduct> {
  return apiFetch<ApparelProduct>(`/apparel-products/${id}`, { method: "PUT", body: input, token });
}

export function deleteApparelProduct(id: string, token: string): Promise<void> {
  return apiFetch<void>(`/apparel-products/${id}`, { method: "DELETE", token });
}
