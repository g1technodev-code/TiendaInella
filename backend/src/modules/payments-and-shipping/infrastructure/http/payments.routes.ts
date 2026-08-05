import { Router } from "express";
import { asyncHandler } from "../../../../shared/utils/async-handler";
import { authMiddleware } from "../../../../shared/middlewares/auth.middleware";
import { PaymentsController } from "./payments.controller";

export const paymentsRouter = Router();

paymentsRouter.post("/charge", authMiddleware, asyncHandler(PaymentsController.charge));
paymentsRouter.post("/:paymentId/refund", authMiddleware, asyncHandler(PaymentsController.refund));
