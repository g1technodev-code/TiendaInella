import { Prisma } from "@prisma/client";
import { ApparelAttributes, ApparelGender, ApparelSize } from "../domain/apparel-variant.entity";

const APPAREL_SIZES: readonly ApparelSize[] = ["XS", "S", "M", "L", "XL", "XXL"];
const APPAREL_GENDERS: readonly ApparelGender[] = ["MALE", "FEMALE", "UNISEX", "KIDS"];

function isApparelSize(value: unknown): value is ApparelSize {
  return typeof value === "string" && (APPAREL_SIZES as readonly string[]).includes(value);
}

function isApparelGender(value: unknown): value is ApparelGender {
  return typeof value === "string" && (APPAREL_GENDERS as readonly string[]).includes(value);
}

/**
 * Validates and narrows the untyped JSON payload stored in `ProductVariant.attributes`
 * into the strongly-typed domain shape. Throws on malformed persisted data instead of
 * silently trusting the column, since `Prisma.JsonValue` carries no compile-time guarantee.
 */
export function toApparelAttributes(value: Prisma.JsonValue): ApparelAttributes {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error("Invalid ApparelAttributes JSON payload: expected an object");
  }

  const { size, color, hexColor, composition, gender } = value as Record<string, unknown>;

  if (!isApparelSize(size)) {
    throw new Error(`Invalid ApparelAttributes.size: ${JSON.stringify(size)}`);
  }
  if (typeof color !== "string" || color.length === 0) {
    throw new Error("Invalid ApparelAttributes.color: expected a non-empty string");
  }
  if (typeof hexColor !== "string" || hexColor.length === 0) {
    throw new Error("Invalid ApparelAttributes.hexColor: expected a non-empty string");
  }
  if (typeof composition !== "string" || composition.length === 0) {
    throw new Error("Invalid ApparelAttributes.composition: expected a non-empty string");
  }
  if (!isApparelGender(gender)) {
    throw new Error(`Invalid ApparelAttributes.gender: ${JSON.stringify(gender)}`);
  }

  return { size, color, hexColor, composition, gender };
}

export function toApparelAttributesJson(attributes: ApparelAttributes): Prisma.InputJsonValue {
  return { ...attributes };
}
