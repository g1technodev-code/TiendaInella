import { randomUUID } from "crypto";
import { Prisma, PrismaClient, Product, ProductType, ProductVariant } from "@prisma/client";
import { prisma } from "../../../../shared/infrastructure/database/prisma-client";
import { NotFoundError } from "../../../../shared/errors/app-error";
import { slugify } from "../../../../shared/utils/slugify";
import { TechCatalogRepository } from "../../domain/tech-catalog.repository";
import { TechProduct } from "../../domain/tech-product.entity";
import { CreateTechProductInput } from "../../domain/tech-product.types";
import { iPhoneVariant } from "../../domain/iphone-variant.entity";
import { toIPhoneAttributes, toIPhoneAttributesJson } from "../iphone-attributes.mapper";

type ProductWithVariants = Product & { variants: ProductVariant[] };

function toProductAttributesJson(model: string): Prisma.InputJsonValue {
  return { model };
}

function parseModel(value: Prisma.JsonValue | null, fallback: string): string {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return fallback;
  }

  const { model } = value as Record<string, unknown>;
  return typeof model === "string" && model.length > 0 ? model : fallback;
}

/**
 * `Product`/`ProductVariant` are shared, generic tables (see prisma/schema.prisma) used by
 * both the apparel and tech catalogs. Every query here is scoped by `type: TECH_IPHONE` so
 * this repository never leaks or mutates apparel products.
 */
export class PrismaTechProductRepository implements TechCatalogRepository {
  constructor(private readonly client: PrismaClient = prisma) {}

  async findAll(): Promise<TechProduct[]> {
    const rows = await this.client.product.findMany({
      where: { type: ProductType.TECH_IPHONE },
      include: { variants: true },
      orderBy: { createdAt: "desc" },
    });

    return rows.map((row) => this.toDomain(row));
  }

  async findById(id: string): Promise<TechProduct | null> {
    const row = await this.client.product.findFirst({
      where: { id, type: ProductType.TECH_IPHONE },
      include: { variants: true },
    });

    return row ? this.toDomain(row) : null;
  }

  async findByImei(imei: string): Promise<TechProduct | null> {
    const row = await this.client.product.findFirst({
      where: { type: ProductType.TECH_IPHONE, variants: { some: { imei } } },
      include: { variants: true },
    });

    return row ? this.toDomain(row) : null;
  }

  async create(input: CreateTechProductInput): Promise<TechProduct> {
    const slug = `${slugify(input.name)}-${randomUUID().slice(0, 8)}`;

    const row = await this.client.product.create({
      data: {
        title: input.name,
        slug,
        description: input.description,
        type: ProductType.TECH_IPHONE,
        basePrice: new Prisma.Decimal(input.price),
        attributes: toProductAttributesJson(input.model),
        images: input.images,
        variants: {
          create: input.variants.map((variant) => ({
            sku: variant.sku,
            imei: variant.imei,
            price: new Prisma.Decimal(variant.price),
            stock: variant.stock,
            attributes: toIPhoneAttributesJson(variant.attributes),
          })),
        },
      },
      include: { variants: true },
    });

    return this.toDomain(row);
  }

  async update(id: string, input: Partial<CreateTechProductInput>): Promise<TechProduct> {
    const existing = await this.client.product.findFirst({ where: { id, type: ProductType.TECH_IPHONE } });
    if (!existing) {
      throw new NotFoundError(`Tech product ${id} not found`);
    }

    await this.client.$transaction(async (tx) => {
      await tx.product.update({
        where: { id },
        data: {
          ...(input.name !== undefined ? { title: input.name } : {}),
          ...(input.description !== undefined ? { description: input.description } : {}),
          ...(input.price !== undefined ? { basePrice: new Prisma.Decimal(input.price) } : {}),
          ...(input.images !== undefined ? { images: input.images } : {}),
          ...(input.model !== undefined ? { attributes: toProductAttributesJson(input.model) } : {}),
        },
      });

      if (input.variants !== undefined) {
        await tx.productVariant.deleteMany({ where: { productId: id } });
        await tx.productVariant.createMany({
          data: input.variants.map((variant) => ({
            productId: id,
            sku: variant.sku,
            imei: variant.imei,
            price: new Prisma.Decimal(variant.price),
            stock: variant.stock,
            attributes: toIPhoneAttributesJson(variant.attributes),
          })),
        });
      }
    });

    const updated = await this.findById(id);
    if (!updated) {
      throw new NotFoundError(`Tech product ${id} not found`);
    }
    return updated;
  }

  async delete(id: string): Promise<void> {
    await this.client.product.delete({ where: { id } });
  }

  private toDomain(row: ProductWithVariants): TechProduct {
    const model = parseModel(row.attributes, row.title);

    const variants = row.variants.map((variant) => {
      if (!variant.imei) {
        throw new Error(`ProductVariant ${variant.id} is missing imei for a TECH_IPHONE variant`);
      }

      return new iPhoneVariant(
        variant.id,
        variant.productId,
        variant.sku,
        variant.imei,
        toIPhoneAttributes(variant.attributes),
        variant.price.toNumber(),
        variant.stock,
        variant.createdAt,
        variant.updatedAt
      );
    });

    return new TechProduct(
      row.id,
      row.title,
      row.description,
      model,
      row.basePrice.toNumber(),
      variants,
      row.images,
      row.createdAt,
      row.updatedAt
    );
  }
}
