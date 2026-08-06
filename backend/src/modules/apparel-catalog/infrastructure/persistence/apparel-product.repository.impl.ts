import { randomUUID } from "crypto";
import { Prisma, PrismaClient, Product, ProductType, ProductVariant } from "@prisma/client";
import { prisma } from "../../../../shared/infrastructure/database/prisma-client";
import { NotFoundError } from "../../../../shared/errors/app-error";
import { slugify } from "../../../../shared/utils/slugify";
import { ApparelCatalogRepository } from "../../domain/apparel-catalog.repository";
import { ApparelProduct } from "../../domain/apparel-product.entity";
import { CreateApparelProductInput, SizeGuideEntry } from "../../domain/apparel-product.types";
import { ApparelVariant } from "../../domain/apparel-variant.entity";
import { toApparelAttributes, toApparelAttributesJson } from "../apparel-attributes.mapper";

type ProductWithVariants = Product & { variants: ProductVariant[] };

interface ApparelProductAttributes {
  materials: string[];
  sizeGuide: SizeGuideEntry[];
}

function toProductAttributesJson(materials: string[], sizeGuide: SizeGuideEntry[]): Prisma.InputJsonValue {
  return { materials, sizeGuide } as unknown as Prisma.InputJsonValue;
}

function parseProductAttributes(value: Prisma.JsonValue | null): ApparelProductAttributes {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return { materials: [], sizeGuide: [] };
  }

  const { materials, sizeGuide } = value as Record<string, unknown>;

  return {
    materials: Array.isArray(materials) ? materials.filter((m): m is string => typeof m === "string") : [],
    sizeGuide: Array.isArray(sizeGuide) ? (sizeGuide as SizeGuideEntry[]) : [],
  };
}

/**
 * `Product`/`ProductVariant` are shared, generic tables (see prisma/schema.prisma) used by
 * both the apparel and tech catalogs. Every query here is scoped by `type: APPAREL` so this
 * repository never leaks or mutates tech products.
 */
export class PrismaApparelProductRepository implements ApparelCatalogRepository {
  constructor(private readonly client: PrismaClient = prisma) {}

  async findAll(): Promise<ApparelProduct[]> {
    const rows = await this.client.product.findMany({
      where: { type: ProductType.APPAREL },
      include: { variants: true },
      orderBy: { createdAt: "desc" },
    });

    return rows.map((row) => this.toDomain(row));
  }

  async findById(id: string): Promise<ApparelProduct | null> {
    const row = await this.client.product.findFirst({
      where: { id, type: ProductType.APPAREL },
      include: { variants: true },
    });

    return row ? this.toDomain(row) : null;
  }

  async create(input: CreateApparelProductInput): Promise<ApparelProduct> {
    const slug = `${slugify(input.name)}-${randomUUID().slice(0, 8)}`;

    const row = await this.client.product.create({
      data: {
        title: input.name,
        slug,
        description: input.description,
        type: ProductType.APPAREL,
        basePrice: new Prisma.Decimal(input.price),
        attributes: toProductAttributesJson(input.materials, input.sizeGuide),
        images: input.images,
        variants: {
          create: input.variants.map((variant) => ({
            sku: variant.sku,
            price: new Prisma.Decimal(variant.price),
            stock: variant.stock,
            attributes: toApparelAttributesJson(variant.attributes),
          })),
        },
      },
      include: { variants: true },
    });

    return this.toDomain(row);
  }

  async update(id: string, input: Partial<CreateApparelProductInput>): Promise<ApparelProduct> {
    const existing = await this.client.product.findFirst({ where: { id, type: ProductType.APPAREL } });
    if (!existing) {
      throw new NotFoundError(`Apparel product ${id} not found`);
    }

    const currentAttributes = parseProductAttributes(existing.attributes);

    await this.client.$transaction(async (tx) => {
      await tx.product.update({
        where: { id },
        data: {
          ...(input.name !== undefined ? { title: input.name } : {}),
          ...(input.description !== undefined ? { description: input.description } : {}),
          ...(input.price !== undefined ? { basePrice: new Prisma.Decimal(input.price) } : {}),
          ...(input.images !== undefined ? { images: input.images } : {}),
          ...(input.materials !== undefined || input.sizeGuide !== undefined
            ? {
                attributes: toProductAttributesJson(
                  input.materials ?? currentAttributes.materials,
                  input.sizeGuide ?? currentAttributes.sizeGuide
                ),
              }
            : {}),
        },
      });

      if (input.variants !== undefined) {
        await tx.productVariant.deleteMany({ where: { productId: id } });
        await tx.productVariant.createMany({
          data: input.variants.map((variant) => ({
            productId: id,
            sku: variant.sku,
            price: new Prisma.Decimal(variant.price),
            stock: variant.stock,
            attributes: toApparelAttributesJson(variant.attributes),
          })),
        });
      }
    });

    const updated = await this.findById(id);
    if (!updated) {
      throw new NotFoundError(`Apparel product ${id} not found`);
    }
    return updated;
  }

  async delete(id: string): Promise<void> {
    await this.client.product.delete({ where: { id } });
  }

  private toDomain(row: ProductWithVariants): ApparelProduct {
    const { materials, sizeGuide } = parseProductAttributes(row.attributes);

    const variants = row.variants.map(
      (variant) =>
        new ApparelVariant(
          variant.id,
          variant.productId,
          variant.sku,
          toApparelAttributes(variant.attributes),
          variant.price.toNumber(),
          variant.stock,
          variant.createdAt,
          variant.updatedAt
        )
    );

    return new ApparelProduct(
      row.id,
      row.title,
      row.description,
      row.basePrice.toNumber(),
      materials,
      variants,
      sizeGuide,
      row.images,
      row.createdAt,
      row.updatedAt
    );
  }
}
