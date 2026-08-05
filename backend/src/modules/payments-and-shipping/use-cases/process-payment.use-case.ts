import { PaymentGatewayPort } from "../domain/payment-gateway.port";
import { ChargePaymentInput, ChargePaymentResult } from "../domain/payments-and-shipping.types";

export class ProcessPaymentUseCase {
  constructor(private readonly paymentGateway: PaymentGatewayPort) {}

  async execute(input: ChargePaymentInput): Promise<ChargePaymentResult> {
    return this.paymentGateway.charge(input);
  }
}
