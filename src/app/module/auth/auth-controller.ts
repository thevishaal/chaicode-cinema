import { Request, Response, NextFunction } from "express";
import { AuthServices } from "./auth-service";
import {
  changePasswordSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  signInSchema,
  signUpSchema,
} from "./dtos/auth-dto";
import { env } from "../../common/config/env";
import { ApiResponse } from "../../common/utils/api-response";
import { AuthRequest } from "../../common/middlewares/authenticate-middleware";
import { TokenPayload } from "../../common/utils/jwt-utils";
import { ApiError } from "../../common/utils/api-error";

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

  static async me(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const user = req.user as TokenPayload;
      const { existingUser } = await AuthServices.me(user.userId);

      ApiResponse.ok(res, "User profile fetched successfully", existingUser);
    } catch (error) {
      next(error);
    }
  }

  static async changePassword(
    req: AuthRequest,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const user = req.user as TokenPayload;
      const validatedData = changePasswordSchema.parse(req.body);
      const message = await AuthServices.changePassword(
        user?.userId,
        validatedData,
      );

      ApiResponse.ok(res, message);
    } catch (error) {
      next(error);
    }
  }

  static async refreshToken(req: Request, res: Response, next: NextFunction) {
    try {
      const refreshToken = req.cookies?.refreshToken;
      if (!refreshToken) {
        throw ApiError.unauthorized("Refresh Token is missing");
      }

      const { accessToken: newAccessToken, refreshToken: newRefreshToken } =
        await AuthServices.refreshToken(refreshToken);

      setRefreshCookie(res, newRefreshToken);
      ApiResponse.ok(res, "Access Token refreshed successfully");
    } catch (error) {
      next(error);
    }
  }

  static async verifyEmail(req: Request, res: Response, next: NextFunction) {
    const token = req.query["token"];
    if (!token || typeof token !== "string") {
      throw ApiError.badRequest("Token is missing");
    }

    const message = await AuthServices.verifyEmail(token);
    ApiResponse.ok(res, message);
  }
}
