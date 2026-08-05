import { ApparelGender, ApparelSize, ApparelVariant } from "./apparel-variant.entity";

export interface ApparelVariantSearchFilters {
  productId?: string;
  size?: ApparelSize;
  color?: string;
  gender?: ApparelGender;
  inStockOnly?: boolean;
}

export interface ApparelRepository {
  save(variant: ApparelVariant): Promise<ApparelVariant>;
  findById(id: string): Promise<ApparelVariant | null>;
  findBySku(sku: string): Promise<ApparelVariant | null>;
  search(filters: ApparelVariantSearchFilters): Promise<ApparelVariant[]>;
}
