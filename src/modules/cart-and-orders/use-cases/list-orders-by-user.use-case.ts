import { Order } from "../domain/order.entity";
import { OrderRepository } from "../domain/order.repository";

export class ListOrdersByUserUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(userId: string): Promise<Order[]> {
    return this.orderRepository.findByUserId(userId);
  }
}
