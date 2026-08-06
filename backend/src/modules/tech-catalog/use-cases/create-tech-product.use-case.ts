import { ValidationError } from "../../../shared/errors/app-error";
import { TechCatalogRepository } from "../domain/tech-catalog.repository";
import { TechProduct } from "../domain/tech-product.entity";
import { CreateTechProductInput } from "../domain/tech-product.types";

export class CreateTechProductUseCase {
  constructor(private readonly repository: TechCatalogRepository) {}

  async execute(input: CreateTechProductInput): Promise<TechProduct> {
    if (!input.name?.trim()) {
      throw new ValidationError("Product name is required");
    }
    if (!input.description?.trim()) {
      throw new ValidationError("Product description is required");
    }
    if (!input.model?.trim()) {
      throw new ValidationError("Product model is required");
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
      if (!variant.imei?.trim()) {
        throw new ValidationError(`Variant ${variant.sku} needs an IMEI`);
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
