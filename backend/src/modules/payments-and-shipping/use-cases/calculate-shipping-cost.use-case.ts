import { ShippingProviderPort } from "../domain/shipping-provider.port";
import { ShippingQuoteInput, ShippingQuoteResult } from "../domain/payments-and-shipping.types";

export class CalculateShippingCostUseCase {
  constructor(private readonly shippingProvider: ShippingProviderPort) {}

  async execute(input: ShippingQuoteInput): Promise<ShippingQuoteResult> {
    return this.shippingProvider.getQuote(input);
  }
}
