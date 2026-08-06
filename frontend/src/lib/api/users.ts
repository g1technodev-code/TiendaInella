import { apiFetch } from "./client";

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  role: "customer" | "admin";
  createdAt: string;
  updatedAt: string;
}

export function getUserProfile(userId: string, token: string): Promise<UserProfile> {
  return apiFetch<UserProfile>(`/users/${userId}`, { token });
}
