import { ApparelCatalogRepository } from "../domain/apparel-catalog.repository";
import { ApparelProduct } from "../domain/apparel-product.entity";

export class ListApparelProductsUseCase {
  constructor(private readonly repository: ApparelCatalogRepository) {}

  async execute(): Promise<ApparelProduct[]> {
    return this.repository.findAll();
  }
}
