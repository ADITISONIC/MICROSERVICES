import jwt, { Jwt } from "jsonwebtoken";
import type { JwtPayLoad } from "./types";
import { AppError } from "../error/AppError";

function extractjwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new AppError("JWT_SECRET is not defined in environment", 500);
  }
  return secret;
}

export function signToken(payload: JwtPayLoad): string {
  const expiresIn = process.env.JWT_EXPIRES_IN || "1h";
  return jwt.sign(payload, extractjwtSecret(), {
    expiresIn: expiresIn as jwt.SignOptions["expiresIn"],
  });
}

export function verifyToken(token:string): JwtPayLoad{
    const decodeToken = jwt.verify(token,extractjwtSecret())
    if (typeof decodeToken!=='object'||decodeToken===null||typeof decodeToken.userId!=='string'||(decodeToken.role!=='USER' && decodeToken.role!=='ADMIN')){
       throw new Error("Invalid token payload")
    }
    return {
        userId:decodeToken.userId,
        role:decodeToken.role
    }
}