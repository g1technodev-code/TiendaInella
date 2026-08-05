import { ValidationError } from "../../../shared/errors/app-error";
import { ApparelRepository } from "../../apparel-catalog/domain/apparel-repository.interface";
import { iPhoneRepository } from "../../tech-catalog/domain/iphone-repository.interface";
import { PaymentGatewayPort } from "../../payments-and-shipping/domain/payment-gateway.port";
import { CartRepository } from "../domain/cart.repository";
import { Order } from "../domain/order.entity";
import { OrderRepository } from "../domain/order.repository";
import { OrderStatus } from "../domain/order-status.enum";
import { ShippingAddress } from "../domain/order.types";

export interface CheckoutCartInput {
  userId: string;
  shippingAddress: ShippingAddress;
  shippingCost: number;
}

/**
 * Checkout auto-approves payment via a mock `PaymentGatewayPort` adapter (no real payment
 * provider is configured) so the whole purchase flow can be exercised end-to-end: create the
 * order, decrement stock, "charge" the mock gateway, mark the order PAID, clear the cart.
 */
export class CheckoutCartUseCase {
  constructor(
    private readonly cartRepository: CartRepository,
    private readonly orderRepository: OrderRepository,
    private readonly apparelRepository: ApparelRepository,
    private readonly iPhoneRepository: iPhoneRepository,
    private readonly paymentGateway: PaymentGatewayPort
  ) {}

  async execute(input: CheckoutCartInput): Promise<Order> {
    const cart = await this.cartRepository.findByUserId(input.userId);
    if (!cart || cart.items.length === 0) {
      throw new ValidationError("Cannot checkout an empty cart");
    }

    for (const item of cart.items) {
      const repository = item.type === "apparel" ? this.apparelRepository : this.iPhoneRepository;
      const variant = await repository.findById(item.variantId);
      if (!variant || variant.stock < item.quantity) {
        throw new ValidationError(`Not enough stock for variant ${item.variantId}`);
      }
    }

    const order = await this.orderRepository.create({
      userId: input.userId,
      items: cart.items,
      shippingAddress: input.shippingAddress,
      shippingCost: input.shippingCost,
    });

    for (const item of cart.items) {
      const repository = item.type === "apparel" ? this.apparelRepository : this.iPhoneRepository;
      await repository.decrementStock(item.variantId, item.quantity);
    }

    await this.paymentGateway.charge({
      orderId: order.id,
      amount: order.total,
      currency: "ARS",
      paymentMethodToken: "mock-token",
    });

    const paidOrder = await this.orderRepository.updateStatus(order.id, OrderStatus.PAID);

    await this.cartRepository.clear(input.userId);

    return paidOrder;
  }
}
