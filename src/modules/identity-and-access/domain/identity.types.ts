import { Role } from "./role.enum";

export interface RegisterUserInput {
  email: string;
  password: string;
  fullName: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface AuthResult {
  token: string;
  userId: string;
  role: Role;
}
