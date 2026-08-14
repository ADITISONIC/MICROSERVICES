import { Response, Request, NextFunction } from "express";
import { AppError, verifyToken } from "shared";
import { getAllowedRoles, isPublicRoute } from "../rbac";

const IDENTITY_HEADERS = ["x-user-id", "x-user-role"] as const;

function stripIdentityHeaders(req: Request) {
  for (const header of IDENTITY_HEADERS) {
    delete req.headers[header];
  }
}

function requestPath(req: Request) {
  const combined = `${req.baseUrl}${req.path}`;
  if (combined.length > 1 && combined.endsWith("/")) {
    return combined.slice(0, -1);
  }
  return combined || "/";
}

function attachGatewaySecret(req: Request) {
  const secret = process.env.GATEWAY_SECRET;
  if (!secret) {
    throw new AppError("GATEWAY_SECRET is not set", 500);
  }
  req.headers["x-gateway-secret"] = secret;
}

function attachUserHeaders(req: Request, userId: string, role: string) {
  req.headers["x-user-id"] = userId;
  req.headers["x-user-role"] = role;
}

export function gatewayAuth(req: Request, _res: Response, next: NextFunction) {
  try {
    stripIdentityHeaders(req);
    attachGatewaySecret(req);

    const path = requestPath(req);
    if (isPublicRoute(req.method, path)) {
      return next();
    }
    const authHeader = req.header("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      throw new AppError("Missing or invalid auth token", 401);
    }
    const token = authHeader.slice("Bearer ".length).trim();
    const payload = verifyToken(token);
    const allowedRoles = getAllowedRoles(req.method, path);
    if (!allowedRoles) {
      throw new AppError("Route not found", 404);
    }
    if (!allowedRoles.includes(payload.role)) {
      throw new AppError("Forbidden", 403);
    }
    attachUserHeaders(req, payload.userId, payload.role);
    next();
  } catch (err) {
    if (err instanceof AppError) {
      return next(err);
    }
    return next(new AppError("Invalid ", 401));
  }
}
