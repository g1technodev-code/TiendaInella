import { ApparelProduct } from "../../domain/apparel-product.entity";

/**
 * Maps between the persistence representation (DB row / document) and the domain entity.
 * Replace `unknown` with the actual persistence model once the DB driver/ORM is chosen.
 */
export class ApparelProductMapper {
  static toDomain(_raw: unknown): ApparelProduct {
    throw new Error("ApparelProductMapper.toDomain not implemented");
  }

  static toPersistence(product: ApparelProduct): unknown {
    return { ...product };
  }
}
