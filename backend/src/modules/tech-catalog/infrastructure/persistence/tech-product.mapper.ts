import { TechProduct } from "../../domain/tech-product.entity";

/**
 * Maps between the persistence representation (DB row / document) and the domain entity.
 * Replace `unknown` with the actual persistence model once the DB driver/ORM is chosen.
 */
export class TechProductMapper {
  static toDomain(_raw: unknown): TechProduct {
    throw new Error("TechProductMapper.toDomain not implemented");
  }

  static toPersistence(product: TechProduct): unknown {
    return { ...product };
  }
}
