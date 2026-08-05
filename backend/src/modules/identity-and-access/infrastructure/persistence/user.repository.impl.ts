import { Role } from "../../domain/role.enum";
import { User } from "../../domain/user.entity";
import { UserRepository } from "../../domain/user.repository";

/**
 * In-memory placeholder implementation. Swap for a real DB-backed
 * repository (using shared/infrastructure/database/db-client) once persistence is implemented.
 */
export class UserRepositoryImpl implements UserRepository {
  private readonly users: User[] = [];

  async findById(id: string): Promise<User | null> {
    return this.users.find((user) => user.id === id) ?? null;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.users.find((user) => user.email === email) ?? null;
  }

  async create(_user: { email: string; passwordHash: string; fullName: string }): Promise<User> {
    throw new Error("UserRepositoryImpl.create not implemented");
  }

  async updateRole(_id: string, _role: Role): Promise<User> {
    throw new Error("UserRepositoryImpl.updateRole not implemented");
  }
}
