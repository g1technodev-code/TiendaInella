import { apiFetch } from "./client";

export interface ShippingQuoteInput {
  destinationPostalCode: string;
  weightGrams: number;
}

export interface ShippingQuoteResult {
  carrier: string;
  cost: number;
  estimatedDays: number;
}

export function getShippingQuote(input: ShippingQuoteInput): Promise<ShippingQuoteResult> {
  return apiFetch<ShippingQuoteResult>("/shipping/quote", { method: "POST", body: input });
}
