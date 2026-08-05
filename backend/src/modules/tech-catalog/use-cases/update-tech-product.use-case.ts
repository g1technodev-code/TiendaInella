import { TechCatalogRepository } from "../domain/tech-catalog.repository";
import { TechProduct } from "../domain/tech-product.entity";
import { CreateTechProductInput } from "../domain/tech-product.types";

export class UpdateTechProductUseCase {
  constructor(private readonly repository: TechCatalogRepository) {}

  async execute(id: string, input: Partial<CreateTechProductInput>): Promise<TechProduct> {
    return this.repository.update(id, input);
  }
}
