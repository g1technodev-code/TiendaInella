export type IPhoneStorage = "64GB" | "128GB" | "256GB" | "512GB" | "1TB";

export type IPhoneCondition = "NEW" | "GRADE_A" | "GRADE_B" | "GRADE_C";

export interface iPhoneAttributes {
  storage: IPhoneStorage;
  color: string;
  condition: IPhoneCondition;
  batteryHealthPercentage: number;
  includesBox: boolean;
  warrantyMonths: number;
}

export class iPhoneVariant {
  constructor(
    public readonly id: string,
    public readonly productId: string,
    public readonly sku: string,
    public readonly imei: string,
    public attributes: iPhoneAttributes,
    public price: number,
    public stock: number,
    public readonly createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}

  get isInStock(): boolean {
    return this.stock > 0;
  }
}
