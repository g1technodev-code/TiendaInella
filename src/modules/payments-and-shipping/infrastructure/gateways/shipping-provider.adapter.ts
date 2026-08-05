import { env } from "../../../../config/env";
import { ShippingProviderPort } from "../../domain/shipping-provider.port";
import { ShippingQuoteInput, ShippingQuoteResult } from "../../domain/payments-and-shipping.types";

/**
 * Adapter for the external shipping/carrier provider.
 * Replace the method body with a real HTTP call using env.shippingProvider.baseUrl / apiKey.
 */
export class ShippingProviderAdapter implements ShippingProviderPort {
  async getQuote(_input: ShippingQuoteInput): Promise<ShippingQuoteResult> {
    if (!env.shippingProvider.baseUrl) {
      throw new Error("SHIPPING_PROVIDER_BASE_URL is not configured");
    }
    throw new Error("ShippingProviderAdapter.getQuote not implemented");
  }
}
