import { Request, Response } from "express";
import { LoginUserUseCase } from "../../use-cases/login-user.use-case";
import { RegisterUserUseCase } from "../../use-cases/register-user.use-case";
import { UserRepositoryImpl } from "../persistence/user.repository.impl";

const userRepository = new UserRepositoryImpl();

const registerUser = new RegisterUserUseCase(userRepository);
const loginUser = new LoginUserUseCase(userRepository);

export class AuthController {
  static async register(req: Request, res: Response): Promise<void> {
    const user = await registerUser.execute(req.body);
    res.status(201).json(user);
  }

  static async login(req: Request, res: Response): Promise<void> {
    const result = await loginUser.execute(req.body);
    res.json(result);
  }
}
