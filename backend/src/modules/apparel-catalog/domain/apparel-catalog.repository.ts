import { ApparelProduct } from "./apparel-product.entity";
import { CreateApparelProductInput } from "./apparel-product.types";

export interface ApparelCatalogRepository {
  findAll(): Promise<ApparelProduct[]>;
  findById(id: string): Promise<ApparelProduct | null>;
  create(input: CreateApparelProductInput): Promise<ApparelProduct>;
  update(id: string, input: Partial<CreateApparelProductInput>): Promise<ApparelProduct>;
  delete(id: string): Promise<void>;
}
