import { randomUUID } from "node:crypto";
import { ValidationError } from "../../../shared/errors/app-error";
import { ApparelRepository } from "../domain/apparel-repository.interface";
import { ApparelAttributes, ApparelVariant } from "../domain/apparel-variant.entity";

export interface CreateApparelVariantInput {
  productId: string;
  sku: string;
  attributes: ApparelAttributes;
  price: number;
  stock: number;
}

const HEX_COLOR_PATTERN = /^#[0-9A-Fa-f]{6}$/;

export class CreateApparelVariantUseCase {
  constructor(private readonly repository: ApparelRepository) {}

  async execute(input: CreateApparelVariantInput): Promise<ApparelVariant> {
    this.validate(input);

    const existing = await this.repository.findBySku(input.sku);
    if (existing) {
      throw new ValidationError(`SKU '${input.sku}' is already registered`);
    }

    const variant = new ApparelVariant(
      randomUUID(),
      input.productId,
      input.sku.trim(),
      input.attributes,
      input.price,
      input.stock
    );

    return this.repository.save(variant);
  }

  private validate(input: CreateApparelVariantInput): void {
    if (!input.productId?.trim()) {
      throw new ValidationError("productId is required");
    }
    if (!input.sku?.trim()) {
      throw new ValidationError("sku is required");
    }
    if (!Number.isFinite(input.price) || input.price <= 0) {
      throw new ValidationError("price must be greater than 0");
    }
    if (!Number.isInteger(input.stock) || input.stock < 0) {
      throw new ValidationError("stock must be a non-negative integer");
    }
    if (!input.attributes.color?.trim()) {
      throw new ValidationError("color is required");
    }
    if (!HEX_COLOR_PATTERN.test(input.attributes.hexColor)) {
      throw new ValidationError("hexColor must be a valid hex color, e.g. #FF0000");
    }
    if (!input.attributes.composition?.trim()) {
      throw new ValidationError("composition is required");
    }
  }
}
