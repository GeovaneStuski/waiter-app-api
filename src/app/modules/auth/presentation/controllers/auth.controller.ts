import { Body, Controller, Post, UnauthorizedException } from '@nestjs/common';
import { Public } from '../decorators/public.decorator';
import { LoginDto, RefreshTokenDto } from '../dtos/auth.dto';
import { LoginUseCase } from '../../domain/use-cases/login.use-case';
import { RefreshSessionUseCase } from '../../domain/use-cases/refresh-session.use-case';
import { LogoutUseCase } from '../../domain/use-cases/logout.use-case';
import { InvalidCredentialsError } from '../../domain/errors/invalid-credentials.error';
import { InvalidRefreshTokenError } from '../../domain/errors/invalid-refresh-token.error';
import { CurrentUser } from '../decorators/current-user.decorator';
import type { AuthenticatedUser } from '../../domain/interfaces/authenticated-user.interface';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly refreshSessionUseCase: RefreshSessionUseCase,
    private readonly logoutUseCase: LogoutUseCase,
  ) {}

  @Public()
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    try {
      return await this.loginUseCase.execute(loginDto);
    } catch (error: unknown) {
      if (error instanceof InvalidCredentialsError) {
        throw new UnauthorizedException(error.message);
      }

      throw error;
    }
  }

  @Public()
  @Post('refresh')
  async refresh(@Body() refreshTokenDto: RefreshTokenDto) {
    try {
      return await this.refreshSessionUseCase.execute(refreshTokenDto);
    } catch (error: unknown) {
      if (error instanceof InvalidRefreshTokenError) {
        throw new UnauthorizedException(error.message);
      }

      throw error;
    }
  }

  @Post('logout')
  async logout(@CurrentUser() user: AuthenticatedUser) {
    await this.logoutUseCase.execute(user.id);
  }
}
