import { randomUUID } from "node:crypto";
import { ValidationError } from "../../../shared/errors/app-error";
import { iPhoneRepository } from "../domain/iphone-repository.interface";
import { iPhoneAttributes, iPhoneVariant } from "../domain/iphone-variant.entity";

export interface CreateIPhoneVariantInput {
  productId: string;
  sku: string;
  imei: string;
  attributes: iPhoneAttributes;
  price: number;
  stock: number;
}

export class CreateIPhoneVariantUseCase {
  constructor(private readonly repository: iPhoneRepository) {}

  async execute(input: CreateIPhoneVariantInput): Promise<iPhoneVariant> {
    this.validate(input);

    const [existingBySku, existingByImei] = await Promise.all([
      this.repository.findBySku(input.sku),
      this.repository.findByImei(input.imei),
    ]);
    if (existingBySku) {
      throw new ValidationError(`SKU '${input.sku}' is already registered`);
    }
    if (existingByImei) {
      throw new ValidationError(`IMEI '${input.imei}' is already registered`);
    }

    const variant = new iPhoneVariant(
      randomUUID(),
      input.productId,
      input.sku.trim(),
      input.imei.trim(),
      input.attributes,
      input.price,
      input.stock
    );

    return this.repository.save(variant);
  }

  private validate(input: CreateIPhoneVariantInput): void {
    if (!input.productId?.trim()) {
      throw new ValidationError("productId is required");
    }
    if (!input.sku?.trim()) {
      throw new ValidationError("sku is required");
    }
    if (!input.imei?.trim()) {
      throw new ValidationError("imei is required");
    }
    if (!Number.isFinite(input.price) || input.price <= 0) {
      throw new ValidationError("price must be greater than 0");
    }
    if (!Number.isInteger(input.stock) || input.stock < 0) {
      throw new ValidationError("stock must be a non-negative integer");
    }
    if (!Number.isInteger(input.attributes.warrantyMonths) || input.attributes.warrantyMonths < 0) {
      throw new ValidationError("warrantyMonths must be a non-negative integer");
    }

    const { condition, batteryHealthPercentage } = input.attributes;
    if (batteryHealthPercentage < 0 || batteryHealthPercentage > 100) {
      throw new ValidationError("batteryHealthPercentage must be between 0 and 100");
    }
    if (condition !== "NEW" && batteryHealthPercentage < 50) {
      throw new ValidationError(
        "batteryHealthPercentage must be between 50 and 100 when condition is not NEW"
      );
    }
  }
}
