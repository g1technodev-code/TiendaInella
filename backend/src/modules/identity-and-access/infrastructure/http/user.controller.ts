import { Request, Response } from "express";
import { AssignRoleUseCase } from "../../use-cases/assign-role.use-case";
import { GetUserProfileUseCase } from "../../use-cases/get-user-profile.use-case";
import { PrismaUserRepository } from "../persistence/user.repository.impl";
import { toPublicUser } from "./user-response.mapper";

const userRepository = new PrismaUserRepository();

const getUserProfile = new GetUserProfileUseCase(userRepository);
const assignRole = new AssignRoleUseCase(userRepository);

export class UserController {
  static async getProfile(req: Request, res: Response): Promise<void> {
    const user = await getUserProfile.execute(req.params.id);
    res.json(toPublicUser(user));
  }

  static async assignRole(req: Request, res: Response): Promise<void> {
    const user = await assignRole.execute(req.params.id, req.body.role);
    res.json(toPublicUser(user));
  }
}
