import { NotFoundError } from "../../../shared/errors/app-error";
import { ApparelCatalogRepository } from "../domain/apparel-catalog.repository";
import { ApparelProduct } from "../domain/apparel-product.entity";

export class GetApparelProductByIdUseCase {
  constructor(private readonly repository: ApparelCatalogRepository) {}

  async execute(id: string): Promise<ApparelProduct> {
    const product = await this.repository.findById(id);
    if (!product) {
      throw new NotFoundError(`Apparel product ${id} not found`);
    }
    return product;
  }
}
