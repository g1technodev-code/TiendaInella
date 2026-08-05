import { Cart } from "./cart.entity";
import { AddCartItemInput } from "./cart.types";

export interface CartRepository {
  findByUserId(userId: string): Promise<Cart | null>;
  addItem(userId: string, item: AddCartItemInput): Promise<Cart>;
  removeItem(userId: string, cartItemId: string): Promise<Cart>;
  clear(userId: string): Promise<void>;
}
