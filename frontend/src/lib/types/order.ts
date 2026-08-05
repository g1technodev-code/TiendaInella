import { ProductType } from "./cart";

export interface ShippingAddress {
  fullName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface OrderItem {
  id: string;
  type: ProductType;
  productId: string;
  variantId: string;
  quantity: number;
  unitPrice: number;
}

export type OrderStatus =
  | "pending_payment"
  | "paid"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  shippingCost: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CheckoutInput {
  shippingAddress: ShippingAddress;
  shippingCost: number;
}
