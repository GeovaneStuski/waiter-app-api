import { User } from '../entities/user.entity';
import { UserRole } from '../entities/user-role.enum';
import {
  CreateUserData,
  UserRepository,
} from '../interfaces/user-repository.interface';

export interface SeedInitialUserInput {
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
}

export class SeedInitialUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(input: SeedInitialUserInput): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(input.email);

    if (existingUser) {
      return existingUser;
    }

    return this.userRepository.create(this.toCreateData(input));
  }

  private toCreateData(input: SeedInitialUserInput): CreateUserData {
    return {
      name: input.name,
      email: input.email,
      passwordHash: input.passwordHash,
      role: input.role,
    };
  }
}
