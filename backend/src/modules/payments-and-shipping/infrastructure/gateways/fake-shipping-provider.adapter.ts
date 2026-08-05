import { ShippingProviderPort } from "../../domain/shipping-provider.port";
import { ShippingQuoteInput, ShippingQuoteResult } from "../../domain/payments-and-shipping.types";

const BASE_COST = 1500;
const COST_PER_GRAM = 2.5;

/**
 * Development/demo stand-in for a real shipping/carrier provider (Correo Argentino,
 * Andreani, etc). No real provider is configured yet — this computes a deterministic
 * quote from the destination postal code and package weight so checkout can display
 * a real-looking cost. Swap for a real adapter implementing `ShippingProviderPort`
 * once a provider is contracted.
 */
export class FakeShippingProviderAdapter implements ShippingProviderPort {
  async getQuote(input: ShippingQuoteInput): Promise<ShippingQuoteResult> {
    const cost = Math.round(BASE_COST + input.weightGrams * COST_PER_GRAM);
    const lastDigit = Number(input.destinationPostalCode.replace(/\D/g, "").slice(-1)) || 0;
    const estimatedDays = 3 + (lastDigit % 3);

    return {
      carrier: "Correo Inella",
      cost,
      estimatedDays,
    };
  }
}
