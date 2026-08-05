import { Prisma, PrismaClient, ProductType, ProductVariant } from "@prisma/client";
import { prisma } from "../../../shared/infrastructure/database/prisma-client";
import {
  ApparelRepository,
  ApparelVariantSearchFilters,
} from "../domain/apparel-repository.interface";
import { ApparelVariant } from "../domain/apparel-variant.entity";
import { toApparelAttributes, toApparelAttributesJson } from "./apparel-attributes.mapper";
import { ValidationError } from "../../../shared/errors/app-error";

/**
 * `Product`/`ProductVariant` are shared, generic tables (see prisma/schema.prisma) used by
 * both the apparel and tech catalogs. Every query here is scoped by `product.type: APPAREL`
 * so this repository never leaks or mutates iPhone variants.
 */
export class PrismaApparelRepository implements ApparelRepository {
  constructor(private readonly client: PrismaClient = prisma) {}

  async save(variant: ApparelVariant): Promise<ApparelVariant> {
    const row = await this.client.productVariant.upsert({
      where: { id: variant.id },
      create: {
        id: variant.id,
        sku: variant.sku,
        price: new Prisma.Decimal(variant.price),
        stock: variant.stock,
        attributes: toApparelAttributesJson(variant.attributes),
        product: { connect: { id: variant.productId } },
      },
      update: {
        sku: variant.sku,
        price: new Prisma.Decimal(variant.price),
        stock: variant.stock,
        attributes: toApparelAttributesJson(variant.attributes),
      },
    });

    return this.toDomain(row);
  }

  async findById(id: string): Promise<ApparelVariant | null> {
    const row = await this.client.productVariant.findFirst({
      where: { id, product: { type: ProductType.APPAREL } },
    });

    return row ? this.toDomain(row) : null;
  }

  async findBySku(sku: string): Promise<ApparelVariant | null> {
    const row = await this.client.productVariant.findFirst({
      where: { sku, product: { type: ProductType.APPAREL } },
    });

    return row ? this.toDomain(row) : null;
  }

  async search(filters: ApparelVariantSearchFilters): Promise<ApparelVariant[]> {
    const attributePaths: Prisma.ProductVariantWhereInput[] = [];
    if (filters.size) {
      attributePaths.push({ attributes: { path: ["size"], equals: filters.size } });
    }
    if (filters.color) {
      attributePaths.push({ attributes: { path: ["color"], equals: filters.color } });
    }
    if (filters.gender) {
      attributePaths.push({ attributes: { path: ["gender"], equals: filters.gender } });
    }

    const where: Prisma.ProductVariantWhereInput = {
      product: {
        type: ProductType.APPAREL,
        ...(filters.productId ? { id: filters.productId } : {}),
      },
      ...(filters.inStockOnly ? { stock: { gt: 0 } } : {}),
      ...(attributePaths.length > 0 ? { AND: attributePaths } : {}),
    };

    const rows = await this.client.productVariant.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return rows.map((row) => this.toDomain(row));
  }

  async decrementStock(id: string, quantity: number): Promise<void> {
    const result = await this.client.productVariant.updateMany({
      where: { id, stock: { gte: quantity } },
      data: { stock: { decrement: quantity } },
    });

    if (result.count !== 1) {
      throw new ValidationError("Stock insuficiente");
    }
  }

  private toDomain(row: ProductVariant): ApparelVariant {
    return new ApparelVariant(
      row.id,
      row.productId,
      row.sku,
      toApparelAttributes(row.attributes),
      row.price.toNumber(),
      row.stock,
      row.createdAt,
      row.updatedAt
    );
  }
}
