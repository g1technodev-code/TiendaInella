import { Router } from "express";
import { asyncHandler } from "../../../../shared/utils/async-handler";
import { AuthController } from "./auth.controller";

export const authRouter = Router();

authRouter.post("/register", asyncHandler(AuthController.register));
authRouter.post("/login", asyncHandler(AuthController.login));
