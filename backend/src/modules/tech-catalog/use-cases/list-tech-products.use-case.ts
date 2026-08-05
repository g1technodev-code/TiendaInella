import { TechCatalogRepository } from "../domain/tech-catalog.repository";
import { TechProduct } from "../domain/tech-product.entity";

export class ListTechProductsUseCase {
  constructor(private readonly repository: TechCatalogRepository) {}

  async execute(): Promise<TechProduct[]> {
    return this.repository.findAll();
  }
}
