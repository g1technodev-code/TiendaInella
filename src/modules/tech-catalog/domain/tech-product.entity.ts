import { TechUnit } from "./tech-product.types";

export class TechProduct {
  constructor(
    public readonly id: string,
    public name: string,
    public description: string,
    public model: string,
    public price: number,
    public units: TechUnit[],
    public readonly createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}

  get totalStock(): number {
    return this.units.reduce((total, unit) => total + unit.stock, 0);
  }
}
