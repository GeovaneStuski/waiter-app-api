import { UserRepository } from 'src/app/modules/user/domain/interfaces/user-repository.interface';
import { InvalidRefreshTokenError } from '../errors/invalid-refresh-token.error';
import { PasswordHasher } from '../interfaces/password-hasher.interface';
import {
  AuthTokens,
  TokenService,
} from '../interfaces/token-service.interface';

export interface RefreshSessionUseCaseInput {
  refreshToken: string;
}

export class RefreshSessionUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly passwordHasher: PasswordHasher,
    private readonly tokenService: TokenService,
  ) {}

  async execute(input: RefreshSessionUseCaseInput): Promise<AuthTokens> {
    const payload = await this.tokenService.verifyRefreshToken(
      input.refreshToken,
    );
    const user = await this.userRepository.findById(payload.sub);

    if (!user || user.disabledAt || !user.refreshTokenHash) {
      throw new InvalidRefreshTokenError();
    }

    const isRefreshTokenValid = await this.passwordHasher.compare(
      input.refreshToken,
      user.refreshTokenHash,
    );

    if (!isRefreshTokenValid) {
      throw new InvalidRefreshTokenError();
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
