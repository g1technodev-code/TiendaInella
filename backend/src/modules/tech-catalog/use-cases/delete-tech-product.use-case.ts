import { TechCatalogRepository } from "../domain/tech-catalog.repository";

export class DeleteTechProductUseCase {
  constructor(private readonly repository: TechCatalogRepository) {}

  async execute(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}
