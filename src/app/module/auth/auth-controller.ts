import { Request, Response, NextFunction } from "express";
import { AuthServices } from "./auth-service";
import { signUpSchema } from "./dtos/auth-dto";

export class AuthControllers {
  static async signUp(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const validatedData = signUpSchema.parse(req.body);
      await AuthServices.signUp(validatedData);
    } catch (error) {
      next(error);
    }
  }
}
