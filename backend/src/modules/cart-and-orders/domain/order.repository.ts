import { Order } from "./order.entity";
import { CreateOrderInput } from "./order.types";

export interface OrderRepository {
  findById(id: string): Promise<Order | null>;
  findByUserId(userId: string): Promise<Order[]>;
  create(input: CreateOrderInput): Promise<Order>;
}
