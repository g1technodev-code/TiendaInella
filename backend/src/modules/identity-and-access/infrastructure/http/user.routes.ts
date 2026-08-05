import { Router } from "express";
import { asyncHandler } from "../../../../shared/utils/async-handler";
import { authMiddleware } from "../../../../shared/middlewares/auth.middleware";
import { requireRole } from "../../../../shared/middlewares/require-role.middleware";
import { Role } from "../../domain/role.enum";
import { UserController } from "./user.controller";

export const userRouter = Router();

userRouter.get("/:id", authMiddleware, asyncHandler(UserController.getProfile));
userRouter.patch(
  "/:id/role",
  authMiddleware,
  requireRole(Role.ADMIN),
  asyncHandler(UserController.assignRole)
);
