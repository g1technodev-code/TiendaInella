import { Cart } from "../../domain/cart.entity";

/**
 * Maps between the persistence representation (DB row / document) and the domain entity.
 * Replace `unknown` with the actual persistence model once the DB driver/ORM is chosen.
 */
export class CartMapper {
  static toDomain(_raw: unknown): Cart {
    throw new Error("CartMapper.toDomain not implemented");
  }

  static toPersistence(cart: Cart): unknown {
    return { ...cart };
  }
}
