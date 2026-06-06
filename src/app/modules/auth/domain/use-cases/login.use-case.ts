import { UserRepository } from 'src/app/modules/user/domain/interfaces/user-repository.interface';
import { InvalidCredentialsError } from '../errors/invalid-credentials.error';
import { PasswordHasher } from '../interfaces/password-hasher.interface';
import {
  AuthTokens,
  TokenService,
} from '../interfaces/token-service.interface';

export interface LoginUseCaseInput {
  email: string;
  password: string;
}

export class LoginUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly tokenService: TokenService,
  ) {}

  async execute(input: LoginUseCaseInput): Promise<AuthTokens> {
    const user = await this.userRepository.findByEmail(input.email);

    if (!user || user.disabledAt) {
      throw new InvalidCredentialsError();
    }

    const isPasswordValid = await this.passwordHasher.compare(
      input.password,
      user.passwordHash,
    );

    if (!isPasswordValid) {
      throw new InvalidCredentialsError();
    }

    const tokens = await this.tokenService.generateTokens({
      sub: user.id,
      role: user.role,
    });

    const refreshTokenHash = await this.passwordHasher.hash(
      tokens.refreshToken,
    );

    await this.userRepository.updateRefreshToken(user.id, {
      refreshTokenHash,
      updatedAt: new Date(),
    });

    return tokens;
  }
}
