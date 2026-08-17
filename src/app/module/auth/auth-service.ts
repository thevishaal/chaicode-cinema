import bcrypt from "bcrypt";

import { ApiError } from "../../common/utils/api-error";
import { AuthRepository } from "./auth-repository";
import { SignInInput, SignUpInput } from "./dtos/auth-dto";
import {
  generateAccessToken,
  generateRefreshToken,
  generateResetToken,
  hashedTokenFn,
} from "../../common/utils/jwt-utils";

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
}
