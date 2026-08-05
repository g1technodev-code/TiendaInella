import { ApparelCatalogRepository } from "../domain/apparel-catalog.repository";
import { ApparelProduct } from "../domain/apparel-product.entity";
import { CreateApparelProductInput } from "../domain/apparel-product.types";

export class CreateApparelProductUseCase {
  constructor(private readonly repository: ApparelCatalogRepository) {}

  async execute(input: CreateApparelProductInput): Promise<ApparelProduct> {
    return this.repository.create(input);
  }
}
