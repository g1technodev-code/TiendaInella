import { CartItemType } from "./cart.types";

export interface OrderItem {
  id: string;
  type: CartItemType;
  productId: string;
  variantId: string;
  quantity: number;
  unitPrice: number;
}

export interface ShippingAddress {
  fullName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface CreateOrderInput {
  userId: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  shippingCost: number;
}
