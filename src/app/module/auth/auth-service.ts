import bcrypt from "bcrypt";

import { ApiError } from "../../common/utils/api-error";
import { AuthRepository } from "./auth-repository";
import { SignUpInput } from "./dtos/auth-dto";

const SALT_ROUNDS: number = 10;

export class AuthServices {
  static async signUp(data: SignUpInput) {
    const { name, email, password } = data;

    const existingUser = await AuthRepository.findByEmail(email);

    if (existingUser)
      throw ApiError.conflict("An User with this email already exists");

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // TODO: create verification token

    // TODO: create Refresh, access Tokens
  }
}
