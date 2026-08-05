import { TechProduct } from "./tech-product.entity";
import { CreateTechProductInput } from "./tech-product.types";

export interface TechCatalogRepository {
  findAll(): Promise<TechProduct[]>;
  findById(id: string): Promise<TechProduct | null>;
  findByImei(imei: string): Promise<TechProduct | null>;
  create(input: CreateTechProductInput): Promise<TechProduct>;
  update(id: string, input: Partial<CreateTechProductInput>): Promise<TechProduct>;
  delete(id: string): Promise<void>;
}
