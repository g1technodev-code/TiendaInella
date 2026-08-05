import { ApparelMaterial, ApparelVariant, SizeGuideEntry } from "./apparel-product.types";

export class ApparelProduct {
  constructor(
    public readonly id: string,
    public name: string,
    public description: string,
    public price: number,
    public materials: ApparelMaterial[],
    public variants: ApparelVariant[],
    public sizeGuide: SizeGuideEntry[],
    public readonly createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}

  get totalStock(): number {
    return this.variants.reduce((total, variant) => total + variant.stock, 0);
  }
}
