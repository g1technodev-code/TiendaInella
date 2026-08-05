import { Request, Response } from "express";
import { AddItemToCartUseCase } from "../../use-cases/add-item-to-cart.use-case";
import { CalculateCartTotalsUseCase } from "../../use-cases/calculate-cart-totals.use-case";
import { GetCartUseCase } from "../../use-cases/get-cart.use-case";
import { RemoveItemFromCartUseCase } from "../../use-cases/remove-item-from-cart.use-case";
import { CartRepositoryImpl } from "../persistence/cart.repository.impl";

const cartRepository = new CartRepositoryImpl();

const getCart = new GetCartUseCase(cartRepository);
const addItemToCart = new AddItemToCartUseCase(cartRepository);
const removeItemFromCart = new RemoveItemFromCartUseCase(cartRepository);
const calculateCartTotals = new CalculateCartTotalsUseCase(cartRepository);

export class CartController {
  static async getCart(req: Request, res: Response): Promise<void> {
    const cart = await getCart.execute(req.params.userId);
    res.json(cart);
  }

  static async addItem(req: Request, res: Response): Promise<void> {
    const cart = await addItemToCart.execute(req.params.userId, req.body);
    res.status(201).json(cart);
  }

  static async removeItem(req: Request, res: Response): Promise<void> {
    const cart = await removeItemFromCart.execute(req.params.userId, req.params.itemId);
    res.json(cart);
  }

  static async getTotals(req: Request, res: Response): Promise<void> {
    const totals = await calculateCartTotals.execute(req.params.userId);
    res.json(totals);
  }
}
