import { ApparelCatalogRepository } from "../domain/apparel-catalog.repository";
import { ApparelProduct } from "../domain/apparel-product.entity";
import { CreateApparelProductInput } from "../domain/apparel-product.types";

export class UpdateApparelProductUseCase {
  constructor(private readonly repository: ApparelCatalogRepository) {}

  async execute(id: string, input: Partial<CreateApparelProductInput>): Promise<ApparelProduct> {
    return this.repository.update(id, input);
  }
}
