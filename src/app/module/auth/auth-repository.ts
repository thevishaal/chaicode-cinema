import { eq } from "drizzle-orm";
import { db } from "../../common/db";
import { usersTable } from "../../common/db/schema";
import { SignUpInput } from "./dtos/auth-dto";
import { ApiError } from "../../common/utils/api-error";

export class AuthRepository {
  static async findByEmail(email: string) {
    const [user] = await db
      .select({ id: usersTable.id })
      .from(usersTable)
      .where(eq(usersTable.email, email));

    return user;
  }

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
}
