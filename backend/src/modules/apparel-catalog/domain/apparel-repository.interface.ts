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
  /** Atomically decrements stock; throws if there isn't enough stock available. */
  decrementStock(id: string, quantity: number): Promise<void>;
}
