import { ApparelCatalogRepository } from "../../domain/apparel-catalog.repository";
import { ApparelProduct } from "../../domain/apparel-product.entity";
import { CreateApparelProductInput } from "../../domain/apparel-product.types";

/**
 * In-memory placeholder implementation. Swap for a real DB-backed
 * repository (using shared/infrastructure/database/db-client) once persistence is implemented.
 */
export class ApparelProductRepositoryImpl implements ApparelCatalogRepository {
  private readonly products: ApparelProduct[] = [];

  async findAll(): Promise<ApparelProduct[]> {
    return this.products;
  }

  async findById(id: string): Promise<ApparelProduct | null> {
    return this.products.find((product) => product.id === id) ?? null;
  }

  async create(_input: CreateApparelProductInput): Promise<ApparelProduct> {
    throw new Error("ApparelProductRepositoryImpl.create not implemented");
  }

  async update(_id: string, _input: Partial<CreateApparelProductInput>): Promise<ApparelProduct> {
    throw new Error("ApparelProductRepositoryImpl.update not implemented");
  }

  async delete(_id: string): Promise<void> {
    throw new Error("ApparelProductRepositoryImpl.delete not implemented");
  }
}
