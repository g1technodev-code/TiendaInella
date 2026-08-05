import { NextFunction, Request, Response } from "express";
import { AppError } from "./app-error";
import { logger } from "../infrastructure/logger/logger";

export function httpErrorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  logger.error("Unhandled error", err);
  res.status(500).json({ error: "Internal server error" });
}
