import cors from "cors";
import express, { Application } from "express";
import { httpErrorHandler } from "./shared/errors/http-error-handler.middleware";
import { notFoundMiddleware } from "./shared/middlewares/not-found.middleware";
import { UPLOADS_DIR } from "./shared/middlewares/upload.middleware";

import { apparelCatalogRouter } from "./modules/apparel-catalog/infrastructure/http/apparel-catalog.routes";
import { techCatalogRouter } from "./modules/tech-catalog/infrastructure/http/tech-catalog.routes";
import { cartRouter } from "./modules/cart-and-orders/infrastructure/http/cart.routes";
import { orderRouter } from "./modules/cart-and-orders/infrastructure/http/order.routes";
import { authRouter } from "./modules/identity-and-access/infrastructure/http/auth.routes";
import { userRouter } from "./modules/identity-and-access/infrastructure/http/user.routes";
import { paymentsRouter } from "./modules/payments-and-shipping/infrastructure/http/payments.routes";
import { shippingRouter } from "./modules/payments-and-shipping/infrastructure/http/shipping.routes";
import { uploadRouter } from "./modules/media/infrastructure/http/upload.routes";

export function createApp(): Application {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use("/uploads", express.static(UPLOADS_DIR));

  app.get("/health", (_req, res) => res.json({ status: "ok" }));

  app.use("/api/apparel-products", apparelCatalogRouter);
  app.use("/api/tech-products", techCatalogRouter);
  app.use("/api/cart", cartRouter);
  app.use("/api/orders", orderRouter);
  app.use("/api/auth", authRouter);
  app.use("/api/users", userRouter);
  app.use("/api/payments", paymentsRouter);
  app.use("/api/shipping", shippingRouter);
  app.use("/api/uploads", uploadRouter);

  app.use(notFoundMiddleware);
  app.use(httpErrorHandler);

  return app;
}
