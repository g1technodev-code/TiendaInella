import { NotFoundError, ValidationError } from "../../../shared/errors/app-error";
import { ApparelRepository } from "../../apparel-catalog/domain/apparel-repository.interface";
import { iPhoneRepository } from "../../tech-catalog/domain/iphone-repository.interface";
import { Cart } from "../domain/cart.entity";
import { CartRepository } from "../domain/cart.repository";
import { AddCartItemInput } from "../domain/cart.types";

export class AddItemToCartUseCase {
  constructor(
    private readonly cartRepository: CartRepository,
    private readonly apparelRepository: ApparelRepository,
    private readonly iPhoneRepository: iPhoneRepository
  ) {}

  async execute(userId: string, input: AddCartItemInput): Promise<Cart> {
    if (!Number.isInteger(input.quantity) || input.quantity <= 0) {
      throw new ValidationError("Quantity must be a positive integer");
    }

    const variant =
      input.type === "apparel"
        ? await this.apparelRepository.findById(input.variantId)
        : await this.iPhoneRepository.findById(input.variantId);

    if (!variant || variant.productId !== input.productId) {
      throw new NotFoundError(`Variant ${input.variantId} not found for product ${input.productId}`);
    }

    if (variant.stock < input.quantity) {
      throw new ValidationError("Not enough stock available for this variant");
    }

    return this.cartRepository.addItem(userId, { ...input, unitPrice: variant.price });
  }
}
