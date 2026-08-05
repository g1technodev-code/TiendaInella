import { Cart } from "../domain/cart.entity";
import { CartRepository } from "../domain/cart.repository";
import { AddCartItemInput } from "../domain/cart.types";

export class AddItemToCartUseCase {
  constructor(private readonly cartRepository: CartRepository) {}

  async execute(userId: string, input: AddCartItemInput): Promise<Cart> {
    // TODO: validate product/variant exists and has stock (apparel-catalog / tech-catalog)
    return this.cartRepository.addItem(userId, input);
  }
}
