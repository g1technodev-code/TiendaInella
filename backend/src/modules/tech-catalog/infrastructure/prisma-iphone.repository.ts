import { Prisma, PrismaClient, ProductType, ProductVariant } from "@prisma/client";
import {
  iPhoneRepository,
  iPhoneVariantSearchFilters,
} from "../domain/iphone-repository.interface";
import { iPhoneVariant } from "../domain/iphone-variant.entity";
import { prisma } from "../../../shared/infrastructure/database/prisma-client";
import { toIPhoneAttributes, toIPhoneAttributesJson } from "./iphone-attributes.mapper";
import { ValidationError } from "../../../shared/errors/app-error";

/**
 * `Product`/`ProductVariant` are shared, generic tables (see prisma/schema.prisma) used by
 * both the apparel and tech catalogs. Every query here is scoped by `product.type: TECH_IPHONE`
 * so this repository never leaks or mutates apparel variants.
 */
export class PrismaIPhoneRepository implements iPhoneRepository {
  constructor(private readonly client: PrismaClient = prisma) {}

  async save(variant: iPhoneVariant): Promise<iPhoneVariant> {
    const row = await this.client.productVariant.upsert({
      where: { id: variant.id },
      create: {
        id: variant.id,
        sku: variant.sku,
        imei: variant.imei,
        price: new Prisma.Decimal(variant.price),
        stock: variant.stock,
        attributes: toIPhoneAttributesJson(variant.attributes),
        product: { connect: { id: variant.productId } },
      },
      update: {
        sku: variant.sku,
        imei: variant.imei,
        price: new Prisma.Decimal(variant.price),
        stock: variant.stock,
        attributes: toIPhoneAttributesJson(variant.attributes),
      },
    });

    return this.toDomain(row);
  }

  async findById(id: string): Promise<iPhoneVariant | null> {
    const row = await this.client.productVariant.findFirst({
      where: { id, product: { type: ProductType.TECH_IPHONE } },
    });

    return row ? this.toDomain(row) : null;
  }

  async findBySku(sku: string): Promise<iPhoneVariant | null> {
    const row = await this.client.productVariant.findFirst({
      where: { sku, product: { type: ProductType.TECH_IPHONE } },
    });

    return row ? this.toDomain(row) : null;
  }

  async findByImei(imei: string): Promise<iPhoneVariant | null> {
    const row = await this.client.productVariant.findFirst({
      where: { imei, product: { type: ProductType.TECH_IPHONE } },
    });

    return row ? this.toDomain(row) : null;
  }

  async search(filters: iPhoneVariantSearchFilters): Promise<iPhoneVariant[]> {
    const attributePaths: Prisma.ProductVariantWhereInput[] = [];
    if (filters.storage) {
      attributePaths.push({ attributes: { path: ["storage"], equals: filters.storage } });
    }
    if (filters.condition) {
      attributePaths.push({ attributes: { path: ["condition"], equals: filters.condition } });
    }
    if (filters.color) {
      attributePaths.push({ attributes: { path: ["color"], equals: filters.color } });
    }

    const where: Prisma.ProductVariantWhereInput = {
      product: {
        type: ProductType.TECH_IPHONE,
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

  private toDomain(row: ProductVariant): iPhoneVariant {
    if (!row.imei) {
      throw new Error(`ProductVariant ${row.id} is missing imei for a TECH_IPHONE variant`);
    }

    return new iPhoneVariant(
      row.id,
      row.productId,
      row.sku,
      row.imei,
      toIPhoneAttributes(row.attributes),
      row.price.toNumber(),
      row.stock,
      row.createdAt,
      row.updatedAt
    );
  }
}
