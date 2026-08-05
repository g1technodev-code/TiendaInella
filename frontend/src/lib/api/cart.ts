import { apiFetch } from "./client";
import { ProductType } from "../types/cart";

export interface BackendCartItem {
  id: string;
  type: ProductType;
  productId: string;
  variantId: string;
  quantity: number;
  unitPrice: number;
}

export interface BackendCart {
  id: string;
  userId: string;
  items: BackendCartItem[];
  updatedAt: string;
}

export interface AddCartItemPayload {
  type: ProductType;
  productId: string;
  variantId: string;
  quantity: number;
}

export function getCart(userId: string): Promise<BackendCart> {
  return apiFetch<BackendCart>(`/cart/${userId}`);
}

export function addCartItem(userId: string, input: AddCartItemPayload): Promise<BackendCart> {
  return apiFetch<BackendCart>(`/cart/${userId}/items`, { method: "POST", body: input });
}

export function updateCartItemQuantity(userId: string, itemId: string, quantity: number): Promise<BackendCart> {
  return apiFetch<BackendCart>(`/cart/${userId}/items/${itemId}`, {
    method: "PATCH",
    body: { quantity },
  });
}

export function removeCartItem(userId: string, itemId: string): Promise<BackendCart> {
  return apiFetch<BackendCart>(`/cart/${userId}/items/${itemId}`, { method: "DELETE" });
}
