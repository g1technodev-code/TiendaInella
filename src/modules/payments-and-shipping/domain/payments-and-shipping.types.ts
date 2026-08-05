export interface ChargePaymentInput {
  orderId: string;
  amount: number;
  currency: string;
  paymentMethodToken: string;
}

export interface ChargePaymentResult {
  paymentId: string;
  providerReference: string;
}

export interface ShippingQuoteInput {
  destinationPostalCode: string;
  weightGrams: number;
}

export interface ShippingQuoteResult {
  carrier: string;
  cost: number;
  estimatedDays: number;
}
