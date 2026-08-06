import { ApparelMaterial, SizeGuideEntry } from "./apparel-product.types";
import { ApparelVariant } from "./apparel-variant.entity";

export class ApparelProduct {
  constructor(
    public readonly id: string,
    public name: string,
    public description: string,
    public price: number,
    public materials: ApparelMaterial[],
    public variants: ApparelVariant[],
    public sizeGuide: SizeGuideEntry[],
    public images: string[] = [],
    public readonly createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}

  get totalStock(): number {
    return this.variants.reduce((total, variant) => total + variant.stock, 0);
  }
}
