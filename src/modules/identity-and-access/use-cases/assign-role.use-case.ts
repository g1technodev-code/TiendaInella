import { Role } from "../domain/role.enum";
import { User } from "../domain/user.entity";
import { UserRepository } from "../domain/user.repository";

export class AssignRoleUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(userId: string, role: Role): Promise<User> {
    return this.userRepository.updateRole(userId, role);
  }
}
