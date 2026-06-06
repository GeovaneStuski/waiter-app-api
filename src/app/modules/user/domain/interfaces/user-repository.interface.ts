import { User } from '../entities/user.entity';
import { UserRole } from '../entities/user-role.enum';

export interface CreateUserData {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
}

export interface UpdateUserRefreshTokenData {
  refreshTokenHash: string | null;
  updatedAt: Date;
}

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');

export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  create(data: CreateUserData): Promise<User>;
  updateRefreshToken(
    id: string,
    data: UpdateUserRefreshTokenData,
  ): Promise<User | null>;
}
