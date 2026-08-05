import { PaymentGatewayPort } from "../domain/payment-gateway.port";

export class RefundPaymentUseCase {
  constructor(private readonly paymentGateway: PaymentGatewayPort) {}

  async execute(paymentId: string): Promise<void> {
    return this.paymentGateway.refund(paymentId);
  }
}
