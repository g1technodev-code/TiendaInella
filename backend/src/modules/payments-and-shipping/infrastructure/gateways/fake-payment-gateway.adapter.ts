import { randomUUID } from "crypto";
import { PaymentGatewayPort } from "../../domain/payment-gateway.port";
import { ChargePaymentInput, ChargePaymentResult } from "../../domain/payments-and-shipping.types";

/**
 * Development/demo stand-in for a real payment gateway (Stripe, MercadoPago, etc).
 * No real provider is configured yet — this always approves the charge so the
 * checkout flow can be exercised end-to-end. Swap for a real adapter implementing
 * the same `PaymentGatewayPort` once a provider is contracted; nothing else needs to change.
 */
export class FakePaymentGatewayAdapter implements PaymentGatewayPort {
  async charge(_input: ChargePaymentInput): Promise<ChargePaymentResult> {
    return {
      paymentId: randomUUID(),
      providerReference: `mock-${randomUUID()}`,
    };
  }

  async refund(_paymentId: string): Promise<void> {
    // Simulated: a real adapter would call the provider's refund API here.
  }
}
