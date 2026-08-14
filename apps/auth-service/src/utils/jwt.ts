import jwt from 'jsonwebtoken';
import {JwtPayLoad} from '../types/auth.types'
import { AppError } from '../../../../packages/shared/src/error/AppError';

function extractjwtSecret():string{
    const secret = process.env.JWT_SECRET
    if (!secret) {
        throw new AppError("JWT_SECRET is not defined in environment",500)
    }
    return secret
}


export function signToken(payload:JwtPayLoad):string {
  const expiresIn = process.env.JWT_EXPIRES_IN || '1h';
  return jwt.sign(payload,extractjwtSecret(),{expiresIn:expiresIn as jwt.SignOptions['expiresIn']})
}