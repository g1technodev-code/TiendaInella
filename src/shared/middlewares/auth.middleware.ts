import { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../errors/app-error";

export function authMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    throw new UnauthorizedError("Missing or invalid Authorization header");
  }

  // TODO: verify JWT and attach req.user
  next();
}
