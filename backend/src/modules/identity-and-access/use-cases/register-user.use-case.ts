import bcrypt from "bcrypt";
import { ValidationError } from "../../../shared/errors/app-error";
import { User } from "../domain/user.entity";
import { UserRepository } from "../domain/user.repository";
import { RegisterUserInput } from "../domain/identity.types";

const SALT_ROUNDS = 10;

export class RegisterUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(input: RegisterUserInput): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(input.email);
    if (existingUser) {
      throw new ValidationError(`Email ${input.email} is already registered`);
    }

    if (input.password.length < 6) {
      throw new ValidationError("Password must be at least 6 characters long");
    }

    const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS);

    return this.userRepository.create({
      email: input.email,
      passwordHash,
      fullName: input.fullName,
    });
  }
}
