import { NotFoundError } from "../../../shared/errors/app-error";
import { TechCatalogRepository } from "../domain/tech-catalog.repository";
import { TechProduct } from "../domain/tech-product.entity";

export class FindTechProductByImeiUseCase {
  constructor(private readonly repository: TechCatalogRepository) {}

  async execute(imei: string): Promise<TechProduct> {
    const product = await this.repository.findByImei(imei);
    if (!product) {
      throw new NotFoundError(`Tech product with IMEI ${imei} not found`);
    }
    return product;
  }
}
