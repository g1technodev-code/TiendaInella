import { ValidationError } from "../../../shared/errors/app-error";
import { Cart } from "../domain/cart.entity";
import { CartRepository } from "../domain/cart.repository";

export class UpdateCartItemQuantityUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(userId: string, cartItemId: string, quantity: number): Promise<Cart> {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new ValidationError("Quantity must be a positive integer");
    }

    return this.cartRepository.updateItemQuantity(userId, cartItemId, quantity);
  }
}
