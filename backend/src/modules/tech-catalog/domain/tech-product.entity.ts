import { iPhoneVariant } from "./iphone-variant.entity";

export class TechProduct {
  constructor(
    public readonly id: string,
    public name: string,
    public description: string,
    public model: string,
    public price: number,
    public variants: iPhoneVariant[],
    public images: string[] = [],
    public readonly createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}

  get totalStock(): number {
    return this.variants.reduce((total, variant) => total + variant.stock, 0);
  }
}
