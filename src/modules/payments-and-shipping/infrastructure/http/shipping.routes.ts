import { Router } from "express";
import { asyncHandler } from "../../../../shared/utils/async-handler";
import { ShippingController } from "./shipping.controller";

export const shippingRouter = Router();

shippingRouter.post("/quote", asyncHandler(ShippingController.quote));
