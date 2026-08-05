import { Order } from "../../domain/order.entity";
import { OrderRepository } from "../../domain/order.repository";
import { CreateOrderInput } from "../../domain/order.types";

/**
 * In-memory placeholder implementation. Swap for a real DB-backed
 * repository (using shared/infrastructure/database/db-client) once persistence is implemented.
 */
export class OrderRepositoryImpl implements OrderRepository {
  private readonly orders: Order[] = [];

  async findById(id: string): Promise<Order | null> {
    return this.orders.find((order) => order.id === id) ?? null;
  }

  async findByUserId(userId: string): Promise<Order[]> {
    return this.orders.filter((order) => order.userId === userId);
  }

  async create(_input: CreateOrderInput): Promise<Order> {
    throw new Error("OrderRepositoryImpl.create not implemented");
  }
}
