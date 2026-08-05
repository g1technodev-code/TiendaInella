import { ValidationError } from "../../../shared/errors/app-error";
import { User } from "../domain/user.entity";
import { UserRepository } from "../domain/user.repository";
import { RegisterUserInput } from "../domain/identity.types";

export class RegisterUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(input: RegisterUserInput): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(input.email);
    if (existingUser) {
      throw new ValidationError(`Email ${input.email} is already registered`);
    }

    // TODO: hash input.password before persisting
    return this.userRepository.create({
      email: input.email,
      passwordHash: input.password,
      fullName: input.fullName,
    });
  }
}
