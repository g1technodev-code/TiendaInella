import { Prisma } from "@prisma/client";
import { IPhoneCondition, IPhoneStorage, iPhoneAttributes } from "../domain/iphone-variant.entity";

const IPHONE_STORAGES: readonly IPhoneStorage[] = ["64GB", "128GB", "256GB", "512GB", "1TB"];
const IPHONE_CONDITIONS: readonly IPhoneCondition[] = ["NEW", "GRADE_A", "GRADE_B", "GRADE_C"];

function isIPhoneStorage(value: unknown): value is IPhoneStorage {
  return typeof value === "string" && (IPHONE_STORAGES as readonly string[]).includes(value);
}

function isIPhoneCondition(value: unknown): value is IPhoneCondition {
  return typeof value === "string" && (IPHONE_CONDITIONS as readonly string[]).includes(value);
}

/**
 * Validates and narrows the untyped JSON payload stored in `ProductVariant.attributes`
 * into the strongly-typed domain shape. Throws on malformed persisted data instead of
 * silently trusting the column, since `Prisma.JsonValue` carries no compile-time guarantee.
 */
export function toIPhoneAttributes(value: Prisma.JsonValue): iPhoneAttributes {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error("Invalid iPhoneAttributes JSON payload: expected an object");
  }

  const { storage, color, condition, batteryHealthPercentage, includesBox, warrantyMonths } =
    value as Record<string, unknown>;

  if (!isIPhoneStorage(storage)) {
    throw new Error(`Invalid iPhoneAttributes.storage: ${JSON.stringify(storage)}`);
  }
  if (typeof color !== "string" || color.length === 0) {
    throw new Error("Invalid iPhoneAttributes.color: expected a non-empty string");
  }
  if (!isIPhoneCondition(condition)) {
    throw new Error(`Invalid iPhoneAttributes.condition: ${JSON.stringify(condition)}`);
  }
  if (typeof batteryHealthPercentage !== "number" || Number.isNaN(batteryHealthPercentage)) {
    throw new Error("Invalid iPhoneAttributes.batteryHealthPercentage: expected a number");
  }
  if (typeof includesBox !== "boolean") {
    throw new Error("Invalid iPhoneAttributes.includesBox: expected a boolean");
  }
  if (typeof warrantyMonths !== "number" || Number.isNaN(warrantyMonths)) {
    throw new Error("Invalid iPhoneAttributes.warrantyMonths: expected a number");
  }

  return { storage, color, condition, batteryHealthPercentage, includesBox, warrantyMonths };
}

export function toIPhoneAttributesJson(attributes: iPhoneAttributes): Prisma.InputJsonValue {
  return { ...attributes };
}
