import { Router } from "express";
import { asyncHandler } from "../../../../shared/utils/async-handler";
import { PaymentsController } from "./payments.controller";

export const paymentsRouter = Router();

paymentsRouter.post("/charge", asyncHandler(PaymentsController.charge));
paymentsRouter.post("/:paymentId/refund", asyncHandler(PaymentsController.refund));
