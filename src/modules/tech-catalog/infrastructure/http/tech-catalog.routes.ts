import { Router } from "express";
import { asyncHandler } from "../../../../shared/utils/async-handler";
import { TechCatalogController } from "./tech-catalog.controller";

export const techCatalogRouter = Router();

techCatalogRouter.get("/", asyncHandler(TechCatalogController.list));
techCatalogRouter.get("/imei/:imei", asyncHandler(TechCatalogController.getByImei));
techCatalogRouter.get("/:id", asyncHandler(TechCatalogController.getById));
techCatalogRouter.post("/", asyncHandler(TechCatalogController.create));
techCatalogRouter.put("/:id", asyncHandler(TechCatalogController.update));
techCatalogRouter.delete("/:id", asyncHandler(TechCatalogController.remove));
