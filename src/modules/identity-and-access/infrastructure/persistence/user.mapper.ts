import { User } from "../../domain/user.entity";

/**
 * Maps between the persistence representation (DB row / document) and the domain entity.
 * Replace `unknown` with the actual persistence model once the DB driver/ORM is chosen.
 */
export class UserMapper {
  static toDomain(_raw: unknown): User {
    throw new Error("UserMapper.toDomain not implemented");
  }

  static toPersistence(user: User): unknown {
    return { ...user };
  }
}
