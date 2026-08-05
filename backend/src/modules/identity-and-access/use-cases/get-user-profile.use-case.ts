import { NotFoundError } from "../../../shared/errors/app-error";
import { User } from "../domain/user.entity";
import { UserRepository } from "../domain/user.repository";

export class GetUserProfileUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(userId: string): Promise<User> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new NotFoundError(`User ${userId} not found`);
    }
    return user;
  }
}
