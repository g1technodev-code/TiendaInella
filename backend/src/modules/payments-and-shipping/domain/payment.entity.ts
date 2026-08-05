import { PaymentStatus } from "./payment-status.enum";

export class Payment {
  constructor(
    public readonly id: string,
    public readonly orderId: string,
    public amount: number,
    public currency: string,
    public status: PaymentStatus,
    public providerReference: string,
    public readonly createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}
}
