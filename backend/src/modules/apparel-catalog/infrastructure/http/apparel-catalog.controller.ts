import { Request, Response } from "express";
import { CreateApparelProductUseCase } from "../../use-cases/create-apparel-product.use-case";
import { DeleteApparelProductUseCase } from "../../use-cases/delete-apparel-product.use-case";
import { GetApparelProductByIdUseCase } from "../../use-cases/get-apparel-product-by-id.use-case";
import { ListApparelProductsUseCase } from "../../use-cases/list-apparel-products.use-case";
import { UpdateApparelProductUseCase } from "../../use-cases/update-apparel-product.use-case";
import { PrismaApparelProductRepository } from "../persistence/apparel-product.repository.impl";

const repository = new PrismaApparelProductRepository();

const listApparelProducts = new ListApparelProductsUseCase(repository);
const getApparelProductById = new GetApparelProductByIdUseCase(repository);
const createApparelProduct = new CreateApparelProductUseCase(repository);
const updateApparelProduct = new UpdateApparelProductUseCase(repository);
const deleteApparelProduct = new DeleteApparelProductUseCase(repository);

export class ApparelCatalogController {
  static async list(_req: Request, res: Response): Promise<void> {
    const products = await listApparelProducts.execute();
    res.json(products);
  }

  static async getById(req: Request, res: Response): Promise<void> {
    const product = await getApparelProductById.execute(req.params.id);
    res.json(product);
  }

  static async create(req: Request, res: Response): Promise<void> {
    const product = await createApparelProduct.execute(req.body);
    res.status(201).json(product);
  }

  static async update(req: Request, res: Response): Promise<void> {
    const product = await updateApparelProduct.execute(req.params.id, req.body);
    res.json(product);
  }

  static async remove(req: Request, res: Response): Promise<void> {
    await deleteApparelProduct.execute(req.params.id);
    res.status(204).send();
  }
}
