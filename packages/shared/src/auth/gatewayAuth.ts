import type {Response,Request,NextFunction} from 'express'
import { AppError } from '../error/AppError'

export function requireGatewaySecret(
 req:Request,
 _res:Response,
 next:NextFunction
){
    const expected = process.env.GATEWAY_SECRET
    if(!expected){
        return next(new AppError("GATEWAY_SECRET is not config",500))
    }
    const incoming = req.header("x-gateway-secret")
    if(!incoming || incoming!==expected){
        return next(new AppError("forbidden",401))
    }
    next()
}