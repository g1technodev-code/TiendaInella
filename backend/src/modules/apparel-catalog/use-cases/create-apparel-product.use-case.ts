import { ValidationError } from "../../../shared/errors/app-error";
import { ApparelCatalogRepository } from "../domain/apparel-catalog.repository";
import { ApparelProduct } from "../domain/apparel-product.entity";
import { CreateApparelProductInput } from "../domain/apparel-product.types";

export class CreateApparelProductUseCase {
  constructor(private readonly repository: ApparelCatalogRepository) {}

  async execute(input: CreateApparelProductInput): Promise<ApparelProduct> {
    if (!input.name?.trim()) {
      throw new ValidationError("Product name is required");
    }
    if (!input.description?.trim()) {
      throw new ValidationError("Product description is required");
    }
    if (!(input.price > 0)) {
      throw new ValidationError("Product price must be greater than zero");
    }
    if (!input.variants || input.variants.length === 0) {
      throw new ValidationError("A product needs at least one variant");
    }
    for (const variant of input.variants) {
      if (!variant.sku?.trim()) {
        throw new ValidationError("Every variant needs a SKU");
      }
      if (!(variant.price > 0)) {
        throw new ValidationError(`Variant ${variant.sku} must have a price greater than zero`);
      }
      if (!(variant.stock >= 0)) {
        throw new ValidationError(`Variant ${variant.sku} must have a non-negative stock`);
      }
    }

    return this.repository.create(input);
  }
}
