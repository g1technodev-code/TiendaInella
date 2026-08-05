import { Cart } from "../domain/cart.entity";
import { CartRepository } from "../domain/cart.repository";

export class GetCartUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(userId: string): Promise<Cart> {
    const cart = await this.cartRepository.findByUserId(userId);
    return cart ?? new Cart(userId, userId, []);
  }
}
