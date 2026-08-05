import { Role } from "./role.enum";
import { User } from "./user.entity";

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(user: { email: string; passwordHash: string; fullName: string }): Promise<User>;
  updateRole(id: string, role: Role): Promise<User>;
}
