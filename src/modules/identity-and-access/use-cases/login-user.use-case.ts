import { UnauthorizedError } from "../../../shared/errors/app-error";
import { AuthResult, LoginInput } from "../domain/identity.types";
import { UserRepository } from "../domain/user.repository";

export class LoginUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(input: LoginInput): Promise<AuthResult> {
    const user = await this.userRepository.findByEmail(input.email);
    if (!user) {
      throw new UnauthorizedError("Invalid credentials");
    }

    // TODO: verify input.password against user.passwordHash and sign a JWT
    throw new Error("LoginUserUseCase not implemented");
  }
}
