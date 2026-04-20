import { eq } from "drizzle-orm";
import { db } from "../../db";
import { users } from "../../db/schema";
import { User, UserRepository } from "./user.entity";

export class DrizzleUserRepository implements UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user ?? null;
  }

  async create(email: string, password: string): Promise<User> {
    const [user] = await db
      .insert(users)
      .values({ email, password })
      .returning();
    return user;
  }
}

// SOLID
// Single Responsibility Principle - 
// Open/Closed Principle
// Liskov Substitution Principle
// Interface Segregation Principle
// Dependency Inversion Principle

// const x = 0 || 10;
// const y = 0 ?? 10;
