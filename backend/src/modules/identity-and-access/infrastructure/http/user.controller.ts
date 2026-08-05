import { Request, Response } from "express";
import { AssignRoleUseCase } from "../../use-cases/assign-role.use-case";
import { GetUserProfileUseCase } from "../../use-cases/get-user-profile.use-case";
import { UserRepositoryImpl } from "../persistence/user.repository.impl";

const userRepository = new UserRepositoryImpl();

const getUserProfile = new GetUserProfileUseCase(userRepository);
const assignRole = new AssignRoleUseCase(userRepository);

export class UserController {
  static async getProfile(req: Request, res: Response): Promise<void> {
    const user = await getUserProfile.execute(req.params.id);
    res.json(user);
  }

  static async assignRole(req: Request, res: Response): Promise<void> {
    const user = await assignRole.execute(req.params.id, req.body.role);
    res.json(user);
  }
}
