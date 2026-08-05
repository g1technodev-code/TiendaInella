import { Order } from "../../domain/order.entity";

/**
 * Maps between the persistence representation (DB row / document) and the domain entity.
 * Replace `unknown` with the actual persistence model once the DB driver/ORM is chosen.
 */
export class OrderMapper {
  static toDomain(_raw: unknown): Order {
    throw new Error("OrderMapper.toDomain not implemented");
  }

  static toPersistence(order: Order): unknown {
    return { ...order };
  }
}
