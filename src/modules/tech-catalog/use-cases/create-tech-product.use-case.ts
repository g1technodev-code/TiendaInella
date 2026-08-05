import { TechCatalogRepository } from "../domain/tech-catalog.repository";
import { TechProduct } from "../domain/tech-product.entity";
import { CreateTechProductInput } from "../domain/tech-product.types";

export class CreateTechProductUseCase {
  constructor(private readonly repository: TechCatalogRepository) {}

  async execute(input: CreateTechProductInput): Promise<TechProduct> {
    return this.repository.create(input);
  }
}
