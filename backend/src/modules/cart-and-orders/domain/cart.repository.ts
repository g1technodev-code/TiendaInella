import { Cart } from "./cart.entity";
import { AddCartItemWithPrice } from "./cart.types";

export interface CartRepository {
  findByUserId(userId: string): Promise<Cart | null>;
  addItem(userId: string, item: AddCartItemWithPrice): Promise<Cart>;
  updateItemQuantity(userId: string, cartItemId: string, quantity: number): Promise<Cart>;
  removeItem(userId: string, cartItemId: string): Promise<Cart>;
  clear(userId: string): Promise<void>;
}
