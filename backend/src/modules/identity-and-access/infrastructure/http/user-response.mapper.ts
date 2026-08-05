import { User } from "../../domain/user.entity";

/** Strips `passwordHash` before a User ever reaches an HTTP response. */
export function toPublicUser(user: User) {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}
