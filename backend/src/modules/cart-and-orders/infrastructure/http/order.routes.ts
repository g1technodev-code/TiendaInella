import { Router } from "express";
import { asyncHandler } from "../../../../shared/utils/async-handler";
import { OrderController } from "./order.controller";

export const orderRouter = Router();

orderRouter.post("/checkout/:userId", asyncHandler(OrderController.checkout));
orderRouter.get("/user/:userId", asyncHandler(OrderController.listByUser));
orderRouter.get("/:id", asyncHandler(OrderController.getById));
