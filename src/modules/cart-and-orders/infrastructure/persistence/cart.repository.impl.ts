import { Cart } from "../../domain/cart.entity";
import { CartRepository } from "../../domain/cart.repository";
import { AddCartItemInput } from "../../domain/cart.types";

/**
 * In-memory placeholder implementation. Swap for a real DB-backed
 * repository (using shared/infrastructure/database/db-client) once persistence is implemented.
 */
export class CartRepositoryImpl implements CartRepository {
  private readonly carts = new Map<string, Cart>();

  async findByUserId(userId: string): Promise<Cart | null> {
    return this.carts.get(userId) ?? null;
  }

  async addItem(_userId: string, _item: AddCartItemInput): Promise<Cart> {
    throw new Error("CartRepositoryImpl.addItem not implemented");
  }

  async removeItem(_userId: string, _cartItemId: string): Promise<Cart> {
    throw new Error("CartRepositoryImpl.removeItem not implemented");
  }

  async clear(userId: string): Promise<void> {
    this.carts.delete(userId);
  }
}
