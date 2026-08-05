import { NotFoundError } from "../../../shared/errors/app-error";
import { Order } from "../domain/order.entity";
import { OrderRepository } from "../domain/order.repository";

export class GetOrderByIdUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(id: string): Promise<Order> {
    const order = await this.orderRepository.findById(id);
    if (!order) {
      throw new NotFoundError(`Order ${id} not found`);
    }
    return order;
  }
}
