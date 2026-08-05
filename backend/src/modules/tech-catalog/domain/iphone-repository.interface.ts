import { IPhoneCondition, IPhoneStorage, iPhoneVariant } from "./iphone-variant.entity";

export interface iPhoneVariantSearchFilters {
  productId?: string;
  storage?: IPhoneStorage;
  condition?: IPhoneCondition;
  color?: string;
  inStockOnly?: boolean;
}

export interface iPhoneRepository {
  save(variant: iPhoneVariant): Promise<iPhoneVariant>;
  findById(id: string): Promise<iPhoneVariant | null>;
  findBySku(sku: string): Promise<iPhoneVariant | null>;
  findByImei(imei: string): Promise<iPhoneVariant | null>;
  search(filters: iPhoneVariantSearchFilters): Promise<iPhoneVariant[]>;
}
