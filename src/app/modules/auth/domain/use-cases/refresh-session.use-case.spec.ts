import { describe, expect, it, vi } from 'vitest';
import { UserRole } from 'src/app/modules/user/domain/entities/user-role.enum';
import { User } from 'src/app/modules/user/domain/entities/user.entity';
import { InvalidRefreshTokenError } from '../errors/invalid-refresh-token.error';
import { RefreshSessionUseCase } from './refresh-session.use-case';

function makeUser(): User {
  return new User(
    'user-id',
    'Test User',
    'admin@test.com',
    'stored-hash',
    UserRole.STAFF,
    'stored-refresh-hash',
    new Date(),
    null,
    null,
  );
}

describe('RefreshSessionUseCase', () => {
  it('rotates the refresh token when the incoming token is valid', async () => {
    const userRepository = {
      findById: vi.fn().mockResolvedValue(makeUser()),
      updateRefreshToken: vi.fn().mockResolvedValue(makeUser()),
    };
    const passwordHasher = {
      compare: vi.fn().mockResolvedValue(true),
      hash: vi.fn().mockResolvedValue('new-refresh-hash'),
    };
    const tokenService = {
      verifyRefreshToken: vi.fn().mockResolvedValue({
        sub: 'user-id',
        role: UserRole.STAFF,
      }),
      generateTokens: vi.fn().mockResolvedValue({
        accessToken: 'next-access-token',
        refreshToken: 'next-refresh-token',
      }),
    };

    const useCase = new RefreshSessionUseCase(
      userRepository as never,
      passwordHasher as never,
      tokenService as never,
    );

    const result = await useCase.execute({
      refreshToken: 'valid-refresh-token',
    });

    expect(result).toEqual({
      accessToken: 'next-access-token',
      refreshToken: 'next-refresh-token',
    });
    expect(tokenService.verifyRefreshToken).toHaveBeenCalledWith(
      'valid-refresh-token',
    );
    expect(passwordHasher.compare).toHaveBeenCalledWith(
      'valid-refresh-token',
      'stored-refresh-hash',
    );
    expect(passwordHasher.hash).toHaveBeenCalledWith('next-refresh-token');
    expect(userRepository.updateRefreshToken).toHaveBeenCalledOnce();
  });

  it('throws InvalidRefreshTokenError when the token does not match the stored hash', async () => {
    const userRepository = {
      findById: vi.fn().mockResolvedValue(makeUser()),
      updateRefreshToken: vi.fn(),
    };
    const passwordHasher = {
      compare: vi.fn().mockResolvedValue(false),
      hash: vi.fn(),
    };
    const tokenService = {
      verifyRefreshToken: vi.fn().mockResolvedValue({
        sub: 'user-id',
        role: UserRole.STAFF,
      }),
      generateTokens: vi.fn(),
    };

    const useCase = new RefreshSessionUseCase(
      userRepository as never,
      passwordHasher as never,
      tokenService as never,
    );

    await expect(
      useCase.execute({
        refreshToken: 'invalid-refresh-token',
      }),
    ).rejects.toBeInstanceOf(InvalidRefreshTokenError);
    expect(tokenService.generateTokens).not.toHaveBeenCalled();
    expect(userRepository.updateRefreshToken).not.toHaveBeenCalled();
  });
});
