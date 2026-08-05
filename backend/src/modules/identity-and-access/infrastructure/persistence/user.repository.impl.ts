import { PrismaClient, Role as PrismaRole, User as PrismaUser } from "@prisma/client";
import { prisma } from "../../../../shared/infrastructure/database/prisma-client";
import { Role } from "../../domain/role.enum";
import { User } from "../../domain/user.entity";
import { UserRepository } from "../../domain/user.repository";

function toDomainRole(role: PrismaRole): Role {
  return role === PrismaRole.ADMIN ? Role.ADMIN : Role.CUSTOMER;
}

function toPrismaRole(role: Role): PrismaRole {
  return role === Role.ADMIN ? PrismaRole.ADMIN : PrismaRole.CUSTOMER;
}

export class PrismaUserRepository implements UserRepository {
  constructor(private readonly client: PrismaClient = prisma) {}

  async findById(id: string): Promise<User | null> {
    const row = await this.client.user.findUnique({ where: { id } });
    return row ? this.toDomain(row) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const row = await this.client.user.findUnique({ where: { email } });
    return row ? this.toDomain(row) : null;
  }

  async create(user: { email: string; passwordHash: string; fullName: string }): Promise<User> {
    const row = await this.client.user.create({
      data: {
        email: user.email,
        passwordHash: user.passwordHash,
        fullName: user.fullName,
      },
    });
    return this.toDomain(row);
  }

  async updateRole(id: string, role: Role): Promise<User> {
    const row = await this.client.user.update({
      where: { id },
      data: { role: toPrismaRole(role) },
    });
    return this.toDomain(row);
  }

  private toDomain(row: PrismaUser): User {
    return new User(
      row.id,
      row.email,
      row.passwordHash,
      row.fullName,
      toDomainRole(row.role),
      row.createdAt,
      row.updatedAt
    );
  }
}
