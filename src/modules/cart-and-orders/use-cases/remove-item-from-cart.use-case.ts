import { Cart } from "../domain/cart.entity";
import { CartRepository } from "../domain/cart.repository";

export class RemoveItemFromCartUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(userId: string, cartItemId: string): Promise<Cart> {
    return this.cartRepository.removeItem(userId, cartItemId);
  }
}
