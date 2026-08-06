import { Router } from "express";
import { asyncHandler } from "../../../../shared/utils/async-handler";
import { authMiddleware } from "../../../../shared/middlewares/auth.middleware";
import { requireRole } from "../../../../shared/middlewares/require-role.middleware";
import { Role } from "../../../identity-and-access/domain/role.enum";
import { TechCatalogController } from "./tech-catalog.controller";

export const techCatalogRouter = Router();

techCatalogRouter.get("/", asyncHandler(TechCatalogController.list));
techCatalogRouter.get("/imei/:imei", asyncHandler(TechCatalogController.getByImei));
techCatalogRouter.get("/:id", asyncHandler(TechCatalogController.getById));
techCatalogRouter.post(
  "/",
  authMiddleware,
  requireRole(Role.ADMIN),
  asyncHandler(TechCatalogController.create)
);
techCatalogRouter.put(
  "/:id",
  authMiddleware,
  requireRole(Role.ADMIN),
  asyncHandler(TechCatalogController.update)
);
techCatalogRouter.delete(
  "/:id",
  authMiddleware,
  requireRole(Role.ADMIN),
  asyncHandler(TechCatalogController.remove)
);
