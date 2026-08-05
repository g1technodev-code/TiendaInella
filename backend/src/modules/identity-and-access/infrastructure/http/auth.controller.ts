import { Request, Response } from "express";
import { LoginUserUseCase } from "../../use-cases/login-user.use-case";
import { RegisterUserUseCase } from "../../use-cases/register-user.use-case";
import { PrismaUserRepository } from "../persistence/user.repository.impl";
import { toPublicUser } from "./user-response.mapper";

const userRepository = new PrismaUserRepository();

const registerUser = new RegisterUserUseCase(userRepository);
const loginUser = new LoginUserUseCase(userRepository);

export class AuthController {
  static async register(req: Request, res: Response): Promise<void> {
    const user = await registerUser.execute(req.body);
    res.status(201).json(toPublicUser(user));
  }

  static async login(req: Request, res: Response): Promise<void> {
    const result = await loginUser.execute(req.body);
    res.json(result);
  }
}
