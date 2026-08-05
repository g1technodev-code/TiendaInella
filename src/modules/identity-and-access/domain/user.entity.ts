import { Role } from "./role.enum";

export class User {
  constructor(
    public readonly id: string,
    public email: string,
    public passwordHash: string,
    public fullName: string,
    public role: Role = Role.CUSTOMER,
    public readonly createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}
}
