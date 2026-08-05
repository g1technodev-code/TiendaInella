import { Router } from "express";
import { asyncHandler } from "../../../../shared/utils/async-handler";
import { CartController } from "./cart.controller";

export const cartRouter = Router();

cartRouter.get("/:userId", asyncHandler(CartController.getCart));
cartRouter.get("/:userId/totals", asyncHandler(CartController.getTotals));
cartRouter.post("/:userId/items", asyncHandler(CartController.addItem));
cartRouter.delete("/:userId/items/:itemId", asyncHandler(CartController.removeItem));
