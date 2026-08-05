import { Request, Response } from "express";
import { PrismaApparelRepository } from "../../../apparel-catalog/infrastructure/prisma-apparel.repository";
import { PrismaIPhoneRepository } from "../../../tech-catalog/infrastructure/prisma-iphone.repository";
import { AddItemToCartUseCase } from "../../use-cases/add-item-to-cart.use-case";
import { CalculateCartTotalsUseCase } from "../../use-cases/calculate-cart-totals.use-case";
import { GetCartUseCase } from "../../use-cases/get-cart.use-case";
import { RemoveItemFromCartUseCase } from "../../use-cases/remove-item-from-cart.use-case";
import { UpdateCartItemQuantityUseCase } from "../../use-cases/update-cart-item-quantity.use-case";
import { PrismaCartRepository } from "../persistence/cart.repository.impl";

const cartRepository = new PrismaCartRepository();
const apparelRepository = new PrismaApparelRepository();
const iPhoneRepository = new PrismaIPhoneRepository();

const getCart = new GetCartUseCase(cartRepository);
const addItemToCart = new AddItemToCartUseCase(cartRepository, apparelRepository, iPhoneRepository);
const updateCartItemQuantity = new UpdateCartItemQuantityUseCase(cartRepository);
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

  static async updateItemQuantity(req: Request, res: Response): Promise<void> {
    const cart = await updateCartItemQuantity.execute(
      req.params.userId,
      req.params.itemId,
      req.body.quantity
    );
    res.json(cart);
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
