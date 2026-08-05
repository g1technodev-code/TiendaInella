import { ValidationError } from "../../../shared/errors/app-error";
import { Role } from "../domain/role.enum";
import { User } from "../domain/user.entity";
import { UserRepository } from "../domain/user.repository";

const VALID_ROLES: readonly string[] = Object.values(Role);

export class AssignRoleUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(userId: string, role: unknown): Promise<User> {
    if (typeof role !== "string" || !VALID_ROLES.includes(role)) {
      throw new ValidationError(`Invalid role: ${JSON.stringify(role)}`);
    }

    return this.userRepository.updateRole(userId, role as Role);
  }
}
