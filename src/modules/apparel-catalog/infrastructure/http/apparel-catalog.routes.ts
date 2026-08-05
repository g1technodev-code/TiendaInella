import { Router } from "express";
import { asyncHandler } from "../../../../shared/utils/async-handler";
import { ApparelCatalogController } from "./apparel-catalog.controller";

export const apparelCatalogRouter = Router();

apparelCatalogRouter.get("/", asyncHandler(ApparelCatalogController.list));
apparelCatalogRouter.get("/:id", asyncHandler(ApparelCatalogController.getById));
apparelCatalogRouter.post("/", asyncHandler(ApparelCatalogController.create));
apparelCatalogRouter.put("/:id", asyncHandler(ApparelCatalogController.update));
apparelCatalogRouter.delete("/:id", asyncHandler(ApparelCatalogController.remove));
