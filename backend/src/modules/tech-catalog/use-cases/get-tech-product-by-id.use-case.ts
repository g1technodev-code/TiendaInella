import { NotFoundError } from "../../../shared/errors/app-error";
import { TechCatalogRepository } from "../domain/tech-catalog.repository";
import { TechProduct } from "../domain/tech-product.entity";

export class GetTechProductByIdUseCase {
  constructor(private readonly repository: TechCatalogRepository) {}

  async execute(id: string): Promise<TechProduct> {
    const product = await this.repository.findById(id);
    if (!product) {
      throw new NotFoundError(`Tech product ${id} not found`);
    }
    return product;
  }
}
