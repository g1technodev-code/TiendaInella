import { Order } from "./order.entity";
import { OrderStatus } from "./order-status.enum";
import { CreateOrderInput } from "./order.types";

export interface OrderRepository {
  findById(id: string): Promise<Order | null>;
  findByUserId(userId: string): Promise<Order[]>;
  create(input: CreateOrderInput): Promise<Order>;
  updateStatus(id: string, status: OrderStatus): Promise<Order>;
}
