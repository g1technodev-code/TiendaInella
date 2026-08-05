import { ValidationError } from "../../../shared/errors/app-error";
import { CartRepository } from "../domain/cart.repository";
import { Order } from "../domain/order.entity";
import { OrderRepository } from "../domain/order.repository";
import { ShippingAddress } from "../domain/order.types";

export interface CheckoutCartInput {
  userId: string;
  shippingAddress: ShippingAddress;
  shippingCost: number;
}

export class CheckoutCartUseCase {
  constructor(
    private readonly cartRepository: CartRepository,
    private readonly orderRepository: OrderRepository
  ) {}

  async execute(input: CheckoutCartInput): Promise<Order> {
    const cart = await this.cartRepository.findByUserId(input.userId);
    if (!cart || cart.items.length === 0) {
      throw new ValidationError("Cannot checkout an empty cart");
    }

    const order = await this.orderRepository.create({
      userId: input.userId,
      items: cart.items,
      shippingAddress: input.shippingAddress,
      shippingCost: input.shippingCost,
    });

    await this.cartRepository.clear(input.userId);

    return order;
  }
}
