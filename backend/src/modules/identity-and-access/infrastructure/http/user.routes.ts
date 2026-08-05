import { Router } from "express";
import { asyncHandler } from "../../../../shared/utils/async-handler";
import { authMiddleware } from "../../../../shared/middlewares/auth.middleware";
import { UserController } from "./user.controller";

export const userRouter = Router();

userRouter.get("/:id", authMiddleware, asyncHandler(UserController.getProfile));
userRouter.patch("/:id/role", authMiddleware, asyncHandler(UserController.assignRole));
