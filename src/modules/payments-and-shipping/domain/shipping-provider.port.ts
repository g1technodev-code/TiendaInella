import { ShippingQuoteInput, ShippingQuoteResult } from "./payments-and-shipping.types";

/**
 * Port for an external shipping/carrier provider.
 * Implemented by an adapter in infrastructure/gateways.
 */
export interface ShippingProviderPort {
  getQuote(input: ShippingQuoteInput): Promise<ShippingQuoteResult>;
}
