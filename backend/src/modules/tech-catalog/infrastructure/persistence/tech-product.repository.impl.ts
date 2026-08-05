import { TechCatalogRepository } from "../../domain/tech-catalog.repository";
import { TechProduct } from "../../domain/tech-product.entity";
import { CreateTechProductInput } from "../../domain/tech-product.types";

/**
 * In-memory placeholder implementation. Swap for a real DB-backed
 * repository (using shared/infrastructure/database/db-client) once persistence is implemented.
 */
export class TechProductRepositoryImpl implements TechCatalogRepository {
  private readonly products: TechProduct[] = [];

  async findAll(): Promise<TechProduct[]> {
    return this.products;
  }

  async findById(id: string): Promise<TechProduct | null> {
    return this.products.find((product) => product.id === id) ?? null;
  }

  async findByImei(imei: string): Promise<TechProduct | null> {
    return (
      this.products.find((product) => product.variants.some((variant) => variant.imei === imei)) ??
      null
    );
  }

  async create(_input: CreateTechProductInput): Promise<TechProduct> {
    throw new Error("TechProductRepositoryImpl.create not implemented");
  }

  async update(_id: string, _input: Partial<CreateTechProductInput>): Promise<TechProduct> {
    throw new Error("TechProductRepositoryImpl.update not implemented");
  }

  async delete(_id: string): Promise<void> {
    throw new Error("TechProductRepositoryImpl.delete not implemented");
  }
}
