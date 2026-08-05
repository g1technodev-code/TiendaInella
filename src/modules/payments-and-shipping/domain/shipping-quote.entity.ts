export class ShippingQuote {
  constructor(
    public readonly carrier: string,
    public readonly cost: number,
    public readonly estimatedDays: number
  ) {}
}
