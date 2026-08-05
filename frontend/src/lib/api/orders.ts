import { apiFetch } from "./client";
import { CheckoutInput, Order } from "../types/order";

export function checkout(userId: string, input: CheckoutInput): Promise<Order> {
  return apiFetch<Order>(`/orders/checkout/${userId}`, { method: "POST", body: input });
}
