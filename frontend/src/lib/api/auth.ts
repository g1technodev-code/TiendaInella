import { apiFetch } from "./client";

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  fullName: string;
}

export interface AuthResult {
  token: string;
  userId: string;
  role: "customer" | "admin";
}

export function login(input: LoginInput): Promise<AuthResult> {
  return apiFetch<AuthResult>("/auth/login", { method: "POST", body: input });
}

export function register(input: RegisterInput): Promise<AuthResult> {
  return apiFetch<AuthResult>("/auth/register", { method: "POST", body: input });
}
