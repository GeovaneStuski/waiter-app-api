import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { UserRole } from 'src/app/modules/user/domain/entities/user-role.enum';
import { SeedInitialUserUseCase } from 'src/app/modules/user/domain/use-cases/seed-initial-user.use-case';
import type { PasswordHasher } from '../../domain/interfaces/password-hasher.interface';
import { PASSWORD_HASHER } from '../../domain/interfaces/password-hasher.interface';

@Injectable()
export class InitialUserSeedProvider implements OnModuleInit {
  private readonly logger = new Logger(InitialUserSeedProvider.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly seedInitialUserUseCase: SeedInitialUserUseCase,
    @Inject(PASSWORD_HASHER)
    private readonly passwordHasher: PasswordHasher,
  ) {}

  async onModuleInit(): Promise<void> {
    const email = this.configService.get<string>('INITIAL_USER_EMAIL');
    const password = this.configService.get<string>('INITIAL_USER_PASSWORD');

    if (!email || !password) {
      return;
    }

    const name = this.configService.get<string>('INITIAL_USER_NAME') ?? 'Admin';
    const role =
      this.parseRole(this.configService.get<string>('INITIAL_USER_ROLE')) ??
      UserRole.STAFF;

    const passwordHash = await this.passwordHasher.hash(password);

    await this.seedInitialUserUseCase.execute({
      name,
      email,
      passwordHash,
      role,
    });

    this.logger.log(`Initial user ensured for ${email}`);
  }

  private parseRole(role?: string): UserRole | null {
    if (!role) {
      return null;
    }

    return Object.values(UserRole).includes(role as UserRole)
      ? (role as UserRole)
      : null;
  }
}
