import { env } from "../../../../config/env";
import { PaymentGatewayPort } from "../../domain/payment-gateway.port";
import { ChargePaymentInput, ChargePaymentResult } from "../../domain/payments-and-shipping.types";

/**
 * Adapter for the external payment gateway (e.g. Stripe, MercadoPago).
 * Replace the method bodies with real SDK/HTTP calls using env.paymentGateway.apiKey.
 */
export class PaymentGatewayAdapter implements PaymentGatewayPort {
  async charge(_input: ChargePaymentInput): Promise<ChargePaymentResult> {
    if (!env.paymentGateway.apiKey) {
      throw new Error("PAYMENT_GATEWAY_API_KEY is not configured");
    }
    throw new Error("PaymentGatewayAdapter.charge not implemented");
  }

  async refund(_paymentId: string): Promise<void> {
    throw new Error("PaymentGatewayAdapter.refund not implemented");
  }
}
