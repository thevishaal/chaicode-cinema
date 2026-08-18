import { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/api-error";
import { TokenPayload, verifyAccessToken } from "../utils/jwt-utils";

export interface AuthRequest extends Request {
  user?: TokenPayload;
}

export function authenticationMiddleware() {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return next();

    const [scheme, token] = authHeader.split(" ");
    if (scheme !== "Bearer" || !token) {
      throw ApiError.unauthorized("Authorization token is invalid or missing");
    }

    const decoded = verifyAccessToken(token);

    req.user = decoded;
    next();
  };
}

export function restrictMiddleware() {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      throw ApiError.unauthorized("Authorization token is invalid or missing");
    }
    return next();
  };
}
