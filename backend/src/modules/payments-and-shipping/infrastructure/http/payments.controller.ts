import { Request, Response } from "express";
import { ProcessPaymentUseCase } from "../../use-cases/process-payment.use-case";
import { RefundPaymentUseCase } from "../../use-cases/refund-payment.use-case";
import { FakePaymentGatewayAdapter } from "../gateways/fake-payment-gateway.adapter";

const paymentGateway = new FakePaymentGatewayAdapter();

const processPayment = new ProcessPaymentUseCase(paymentGateway);
const refundPayment = new RefundPaymentUseCase(paymentGateway);

export class PaymentsController {
  static async charge(req: Request, res: Response): Promise<void> {
    const result = await processPayment.execute(req.body);
    res.status(201).json(result);
  }

  static async refund(req: Request, res: Response): Promise<void> {
    await refundPayment.execute(req.params.paymentId);
    res.status(204).send();
  }
}
