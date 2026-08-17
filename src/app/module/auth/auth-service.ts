import bcrypt from "bcrypt";

import { ApiError } from "../../common/utils/api-error";
import { AuthRepository } from "./auth-repository";
import {
  ForgotPasswordInput,
  ResetPasswordInput,
  SignInInput,
  SignUpInput,
} from "./dtos/auth-dto";
import {
  generateAccessToken,
  generateRefreshToken,
  generateResetToken,
  hashedTokenFn,
} from "../../common/utils/jwt-utils";
import { env } from "../../common/config/env";

const SALT_ROUNDS: number = 10;

export class AuthServices {
  static async signUp(data: SignUpInput) {
    const { name, email, password } = data;

    const existingUser = await AuthRepository.findByEmail(email);

    if (existingUser)
      throw ApiError.conflict("An User with this email already exists");

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const { rawToken, hashedToken, resetTokenExpiresAt } = generateResetToken();

    const user = await AuthRepository.createUser(
      data,
      hashedPassword,
      hashedToken,
      resetTokenExpiresAt,
    );

    // TODO: send an email for verification
    console.log(`[AuthService] verification email token : ${rawToken}`);

    const accessToken = generateAccessToken({ userId: user.id });
    const refreshToken = generateRefreshToken({ userId: user.id });

    return { user, accessToken, refreshToken };
  }

  static async singIn(data: SignInInput) {
    const { email, password } = data;

    const existingUser = await AuthRepository.findByEmail(email);
    if (!existingUser) throw ApiError.unauthorized("Invalid email or password");

    const isMatched = await bcrypt.compare(password, existingUser.password);
    if (!isMatched) throw ApiError.unauthorized("Invalid email or password");

    const accessToken = generateAccessToken({ userId: existingUser.id });
    const refreshToken = generateRefreshToken({ userId: existingUser.id });

    const safeUser = {
      id: existingUser.id,
      name: existingUser.name,
      email: existingUser.email,
    };

    return { user: safeUser, accessToken, refreshToken };
  }

  static async forgotPassword(data: ForgotPasswordInput) {
    const message =
      "If an account with that email exists, a password reset link has been sent.";
    const { email } = data;

    const existingUser = await AuthRepository.findByEmail(email);
    if (!existingUser)
      return {
        message,
      };

    const { rawToken, hashedToken, resetTokenExpiresAt } = generateResetToken();

    await AuthRepository.updateResetToken(
      existingUser.id,
      hashedToken,
      resetTokenExpiresAt,
    );

    return {
      message,
      mockEmailContent: `Click here to reset password: ${env.APP_URL}/api/auth/reset-password?token=${rawToken}`,
    };
  }

  static async resetPassword(data: ResetPasswordInput) {
    const { password, token } = data;

    const hashedResetToken = hashedTokenFn(token);
    const user = await AuthRepository.findByResetToken(hashedResetToken);

    if (!user) {
      throw ApiError.badRequest("Invalid or expired reset password token");
    }

    if (!user.resetTokenExpiresAt || user.resetTokenExpiresAt < new Date()) {
      throw ApiError.badRequest("Invalid or expired reset password token");
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    await AuthRepository.updatePasswordAndClearToken(user.id, hashedPassword);

    return {
      message: "Password has been successfully reset. You can now login",
    };
  }
}
