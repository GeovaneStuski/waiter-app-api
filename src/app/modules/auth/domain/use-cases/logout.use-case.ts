import { UserRepository } from 'src/app/modules/user/domain/interfaces/user-repository.interface';

export class LogoutUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(userId: string): Promise<void> {
    await this.userRepository.updateRefreshToken(userId, {
      refreshTokenHash: null,
      updatedAt: new Date(),
    });
  }
}
