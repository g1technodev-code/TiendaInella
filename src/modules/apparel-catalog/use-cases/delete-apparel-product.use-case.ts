import { ApparelCatalogRepository } from "../domain/apparel-catalog.repository";

export class DeleteApparelProductUseCase {
  constructor(private readonly repository: ApparelCatalogRepository) {}

  async execute(id: string): Promise<void> {
    return this.repository.delete(id);
  }
}
