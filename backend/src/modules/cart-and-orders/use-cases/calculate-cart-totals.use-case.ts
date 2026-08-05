import { CartRepository } from "../domain/cart.repository";
import { CartTotals } from "../domain/cart.types";

export class CalculateCartTotalsUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(userId: string): Promise<CartTotals> {
    const cart = await this.cartRepository.findByUserId(userId);
    return cart?.calculateTotals() ?? { subtotal: 0, itemCount: 0 };
  }
}
