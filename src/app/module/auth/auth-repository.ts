import { eq } from "drizzle-orm";
import { db } from "../../common/db";
import { usersTable } from "../../common/db/schema";

export class AuthRepository {
  static async findByEmail(email: string) {
    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email))
      .limit(1);

    return user;
  }
}
