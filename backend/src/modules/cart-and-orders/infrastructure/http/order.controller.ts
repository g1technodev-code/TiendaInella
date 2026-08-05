import { Request, Response } from "express";
import { PrismaApparelRepository } from "../../../apparel-catalog/infrastructure/prisma-apparel.repository";
import { PrismaIPhoneRepository } from "../../../tech-catalog/infrastructure/prisma-iphone.repository";
import { FakePaymentGatewayAdapter } from "../../../payments-and-shipping/infrastructure/gateways/fake-payment-gateway.adapter";
import { CheckoutCartUseCase } from "../../use-cases/checkout-cart.use-case";
import { GetOrderByIdUseCase } from "../../use-cases/get-order-by-id.use-case";
import { ListOrdersByUserUseCase } from "../../use-cases/list-orders-by-user.use-case";
import { PrismaCartRepository } from "../persistence/cart.repository.impl";
import { PrismaOrderRepository } from "../persistence/order.repository.impl";

const cartRepository = new PrismaCartRepository();
const orderRepository = new PrismaOrderRepository();
const apparelRepository = new PrismaApparelRepository();
const iPhoneRepository = new PrismaIPhoneRepository();
const paymentGateway = new FakePaymentGatewayAdapter();

const checkoutCart = new CheckoutCartUseCase(
  cartRepository,
  orderRepository,
  apparelRepository,
  iPhoneRepository,
  paymentGateway
);
const getOrderById = new GetOrderByIdUseCase(orderRepository);
const listOrdersByUser = new ListOrdersByUserUseCase(orderRepository);

export class OrderController {
  static async checkout(req: Request, res: Response): Promise<void> {
    const order = await checkoutCart.execute({
      userId: req.params.userId,
      shippingAddress: req.body.shippingAddress,
      shippingCost: req.body.shippingCost,
    });
    res.status(201).json(order);
  }

  static async getById(req: Request, res: Response): Promise<void> {
    const order = await getOrderById.execute(req.params.id);
    res.json(order);
  }

  static async listByUser(req: Request, res: Response): Promise<void> {
    const orders = await listOrdersByUser.execute(req.params.userId);
    res.json(orders);
  }
}
