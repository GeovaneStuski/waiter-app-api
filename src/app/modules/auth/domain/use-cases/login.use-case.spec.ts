import { describe, expect, it, vi } from 'vitest';
import { UserRole } from 'src/app/modules/user/domain/entities/user-role.enum';
import { User } from 'src/app/modules/user/domain/entities/user.entity';
import { InvalidCredentialsError } from '../errors/invalid-credentials.error';
import { LoginUseCase } from './login.use-case';

function makeUser(): User {
  return new User(
    'user-id',
    'Test User',
    'admin@test.com',
    'stored-hash',
    UserRole.STAFF,
    null,
    new Date(),
    null,
    null,
  );
}

describe('LoginUseCase', () => {
  it('returns tokens and persists the hashed refresh token for valid credentials', async () => {
    const userRepository = {
      findByEmail: vi.fn().mockResolvedValue(makeUser()),
      updateRefreshToken: vi.fn().mockResolvedValue(makeUser()),
    };
    const passwordHasher = {
      compare: vi.fn().mockResolvedValue(true),
      hash: vi.fn().mockResolvedValue('hashed-refresh-token'),
    };
    const tokenService = {
      generateTokens: vi.fn().mockResolvedValue({
        accessToken: 'access-token',
        refreshToken: 'refresh-token',
      }),
    };

    const useCase = new LoginUseCase(
      userRepository as never,
      passwordHasher as never,
      tokenService as never,
    );

    const result = await useCase.execute({
      email: 'admin@test.com',
      password: '123456',
    });

    expect(result).toEqual({
      accessToken: 'access-token',
      refreshToken: 'refresh-token',
    });
    expect(userRepository.findByEmail).toHaveBeenCalledWith('admin@test.com');
    expect(passwordHasher.compare).toHaveBeenCalledWith(
      '123456',
      'stored-hash',
    );
    expect(passwordHasher.hash).toHaveBeenCalledWith('refresh-token');
    expect(userRepository.updateRefreshToken).toHaveBeenCalledOnce();
  });

  it('throws InvalidCredentialsError when the password is invalid', async () => {
    const userRepository = {
      findByEmail: vi.fn().mockResolvedValue(makeUser()),
      updateRefreshToken: vi.fn(),
    };
    const passwordHasher = {
      compare: vi.fn().mockResolvedValue(false),
      hash: vi.fn(),
    };
    const tokenService = {
      generateTokens: vi.fn(),
    };

    const useCase = new LoginUseCase(
      userRepository as never,
      passwordHasher as never,
      tokenService as never,
    );

    await expect(
      useCase.execute({
        email: 'admin@test.com',
        password: 'wrong-password',
      }),
    ).rejects.toBeInstanceOf(InvalidCredentialsError);
    expect(tokenService.generateTokens).not.toHaveBeenCalled();
    expect(userRepository.updateRefreshToken).not.toHaveBeenCalled();
  });
});
