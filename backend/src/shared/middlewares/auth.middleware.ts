import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../../config/env";
import { UnauthorizedError } from "../errors/app-error";

interface AccessTokenPayload {
  sub: string;
  role: string;
}

function isAccessTokenPayload(value: unknown): value is AccessTokenPayload {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as Record<string, unknown>).sub === "string" &&
    typeof (value as Record<string, unknown>).role === "string"
  );
}

export function authMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    throw new UnauthorizedError("Missing or invalid Authorization header");
  }

  const token = authHeader.slice("Bearer ".length);

  let payload: unknown;
  try {
    payload = jwt.verify(token, env.jwtSecret);
  } catch {
    throw new UnauthorizedError("Invalid or expired token");
  }

  if (!isAccessTokenPayload(payload)) {
    throw new UnauthorizedError("Invalid token payload");
  }

  req.user = { id: payload.sub, role: payload.role };
  next();
}
