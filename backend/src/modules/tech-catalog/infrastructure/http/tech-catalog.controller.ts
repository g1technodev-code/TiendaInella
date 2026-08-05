import { Request, Response } from "express";
import { CreateTechProductUseCase } from "../../use-cases/create-tech-product.use-case";
import { DeleteTechProductUseCase } from "../../use-cases/delete-tech-product.use-case";
import { FindTechProductByImeiUseCase } from "../../use-cases/find-tech-product-by-imei.use-case";
import { GetTechProductByIdUseCase } from "../../use-cases/get-tech-product-by-id.use-case";
import { ListTechProductsUseCase } from "../../use-cases/list-tech-products.use-case";
import { UpdateTechProductUseCase } from "../../use-cases/update-tech-product.use-case";
import { PrismaTechProductRepository } from "../persistence/tech-product.repository.impl";

const repository = new PrismaTechProductRepository();

const listTechProducts = new ListTechProductsUseCase(repository);
const getTechProductById = new GetTechProductByIdUseCase(repository);
const findTechProductByImei = new FindTechProductByImeiUseCase(repository);
const createTechProduct = new CreateTechProductUseCase(repository);
const updateTechProduct = new UpdateTechProductUseCase(repository);
const deleteTechProduct = new DeleteTechProductUseCase(repository);

export class TechCatalogController {
  static async list(_req: Request, res: Response): Promise<void> {
    const products = await listTechProducts.execute();
    res.json(products);
  }

  static async getById(req: Request, res: Response): Promise<void> {
    const product = await getTechProductById.execute(req.params.id);
    res.json(product);
  }

  static async getByImei(req: Request, res: Response): Promise<void> {
    const product = await findTechProductByImei.execute(req.params.imei);
    res.json(product);
  }

  static async create(req: Request, res: Response): Promise<void> {
    const product = await createTechProduct.execute(req.body);
    res.status(201).json(product);
  }

  static async update(req: Request, res: Response): Promise<void> {
    const product = await updateTechProduct.execute(req.params.id, req.body);
    res.json(product);
  }

  static async remove(req: Request, res: Response): Promise<void> {
    await deleteTechProduct.execute(req.params.id);
    res.status(204).send();
  }
}
