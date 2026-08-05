export type ApparelSize = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export type ApparelGender = "MALE" | "FEMALE" | "UNISEX" | "KIDS";

export interface ApparelAttributes {
  size: ApparelSize;
  color: string;
  hexColor: string;
  composition: string;
  gender: ApparelGender;
}

export class ApparelVariant {
  constructor(
    public readonly id: string,
    public readonly productId: string,
    public readonly sku: string,
    public attributes: ApparelAttributes,
    public price: number,
    public stock: number,
    public readonly createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}

  get isInStock(): boolean {
    return this.stock > 0;
  }
}
