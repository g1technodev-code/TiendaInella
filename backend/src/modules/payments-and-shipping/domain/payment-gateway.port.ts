import { ChargePaymentInput, ChargePaymentResult } from "./payments-and-shipping.types";

/**
 * Port for an external payment gateway (e.g. Stripe, MercadoPago).
 * Implemented by an adapter in infrastructure/gateways.
 */
export interface PaymentGatewayPort {
  charge(input: ChargePaymentInput): Promise<ChargePaymentResult>;
  refund(paymentId: string): Promise<void>;
}
