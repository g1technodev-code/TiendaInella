import { Router } from "express";
import { asyncHandler } from "../../../../shared/utils/async-handler";
import { authMiddleware } from "../../../../shared/middlewares/auth.middleware";
import { requireRole } from "../../../../shared/middlewares/require-role.middleware";
import { Role } from "../../../identity-and-access/domain/role.enum";
import { ApparelCatalogController } from "./apparel-catalog.controller";

export const apparelCatalogRouter = Router();

apparelCatalogRouter.get("/", asyncHandler(ApparelCatalogController.list));
apparelCatalogRouter.get("/:id", asyncHandler(ApparelCatalogController.getById));
apparelCatalogRouter.post(
  "/",
  authMiddleware,
  requireRole(Role.ADMIN),
  asyncHandler(ApparelCatalogController.create)
);
apparelCatalogRouter.put(
  "/:id",
  authMiddleware,
  requireRole(Role.ADMIN),
  asyncHandler(ApparelCatalogController.update)
);
apparelCatalogRouter.delete(
  "/:id",
  authMiddleware,
  requireRole(Role.ADMIN),
  asyncHandler(ApparelCatalogController.remove)
);
