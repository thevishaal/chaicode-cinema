import { Request, Response, NextFunction } from "express";
import { AuthServices } from "./auth-service";
import {
  forgotPasswordSchema,
  resetPasswordSchema,
  signInSchema,
  signUpSchema,
} from "./dtos/auth-dto";
import { env } from "../../common/config/env";
import { ApiResponse } from "../../common/utils/api-response";

// helper function for setRefreshCookie
const setRefreshCookie = (res: Response, token: string) => {
  res.cookie("refreshToken", token, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "strict", // prevents csrf attacks
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7d
  });
};

export class AuthControllers {
  static async signUp(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const validatedData = signUpSchema.parse(req.body);
      const { user, accessToken, refreshToken } =
        await AuthServices.signUp(validatedData);

      // set cookie and removeRefreshToken from body
      setRefreshCookie(res, refreshToken);

      ApiResponse.created(res, "User sign Up successfully", {
        user,
        accessToken,
      });
    } catch (error) {
      next(error);
    }
  }

  static async singIn(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const validatedData = signInSchema.parse(req.body);

      const { user, accessToken, refreshToken } =
        await AuthServices.singIn(validatedData);

      setRefreshCookie(res, refreshToken);

      ApiResponse.ok(res, "User signin successfully", { user, accessToken });
    } catch (error) {
      next(error);
    }
  }

  static async forgotPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const validatedData = forgotPasswordSchema.parse(req.body);

      const { message, mockEmailContent } =
        await AuthServices.forgotPassword(validatedData);

      const data = mockEmailContent;

      ApiResponse.ok(res, message, data);
    } catch (error) {
      next(error);
    }
  }

  static async resetPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const validatedData = resetPasswordSchema.parse(req.body);
      const { message } = await AuthServices.resetPassword(validatedData);

      ApiResponse.ok(res, message);
    } catch (error) {
      next(error);
    }
  }
}
