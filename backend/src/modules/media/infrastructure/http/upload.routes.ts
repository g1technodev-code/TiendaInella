import { Router } from "express";
import { asyncHandler } from "../../../../shared/utils/async-handler";
import { authMiddleware } from "../../../../shared/middlewares/auth.middleware";
import { requireRole } from "../../../../shared/middlewares/require-role.middleware";
import { uploadImage } from "../../../../shared/middlewares/upload.middleware";
import { Role } from "../../../identity-and-access/domain/role.enum";
import { UploadController } from "./upload.controller";

export const uploadRouter = Router();

uploadRouter.post(
  "/images",
  authMiddleware,
  requireRole(Role.ADMIN),
  uploadImage.single("image"),
  asyncHandler(UploadController.uploadImage)
);
