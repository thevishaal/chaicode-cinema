import { eq } from "drizzle-orm";
import { db } from "../../common/db";
import { usersTable } from "../../common/db/schema";
import { SignUpInput } from "./dtos/auth-dto";
import { ApiError } from "../../common/utils/api-error";

export class AuthRepository {
  //* find by email
  static async findByEmail(email: string) {
    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    return user;
  }

  //* create an user
  static async createUser(
    data: SignUpInput,
    hashedPassword: string,
    token: string,
    expAt: Date,
  ) {
    const [newUser] = await db
      .insert(usersTable)
      .values({
        name: data.name,
        email: data.email,
        password: hashedPassword,
        verificationToken: token,
        verificationTokenExpiresAt: expAt,
      })
      .returning({
        id: usersTable.id,
        name: usersTable.name,
        email: usersTable.email,
      });

    if (!newUser) {
      throw ApiError.internal("Failed to create user record");
    }

    return newUser;
  }

  //* update Reset Token
  static async updateResetToken(userId: string, token: string, expAt: Date) {
    await db
      .update(usersTable)
      .set({
        resetToken: token,
        resetTokenExpiresAt: expAt,
      })
      .where(eq(usersTable.id, userId));
  }

  //* find by Reset Token
  static async findByResetToken(token: string) {
    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.resetToken, token));

    return user;
  }

  //* Update Password and Clear Token
  static async updatePasswordAndClearToken(userId: string, password: string) {
    await db
      .update(usersTable)
      .set({ password: password, resetToken: null, resetTokenExpiresAt: null })
      .where(eq(usersTable.id, userId));
  }

  //* find By Id
  static async findById(userId: string) {
    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, userId));

    return user;
  }

  //* change Password
  static async changePassword(userId: string, hashedPassword: string) {
    await db
      .update(usersTable)
      .set({ password: hashedPassword })
      .where(eq(usersTable.id, userId));
  }

  //* find by verification token
  static async findByVerificationToken(token: string) {
    const [user] = await db
      .select({
        userId: usersTable.id,
        isVerified: usersTable.isVerified,
        verificationTokenExpiresAt: usersTable.verificationTokenExpiresAt,
      })
      .from(usersTable)
      .where(eq(usersTable.verificationToken, token));

    return user;
  }

  //* update emailverified and clear Token
  static async updateEmailVerifiedAndClearToken(userId: string) {
    await db
      .update(usersTable)
      .set({
        isVerified: true,
        verificationToken: null,
        verificationTokenExpiresAt: null,
      })
      .where(eq(usersTable.id, userId));
  }
}
