import { Request, Response, NextFunction } from "express";
import * as authService from "../services/auth.service";
import { AppError, successResponse } from "shared";

export async function register(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const user = await authService.register(req.body);
    successResponse(res, { user }, 201);
  } catch (error) {
    next(error);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const result = await authService.login(req.body);
    successResponse(res, result, 200);
  } catch (error) {
    next(error);
  }
}

export async function getme(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.header("x-user-id");
    if (!userId) {
        throw new AppError("User ID not found in request header", 401);
    }
    const user = await authService.getMe(userId);
    successResponse(res, { user });
  } catch (error) {
    next(error);
  }
}
