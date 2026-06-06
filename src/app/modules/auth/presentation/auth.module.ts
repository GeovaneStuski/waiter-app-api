import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { UserModule } from 'src/app/modules/user/presentation/user.module';
import {
  USER_REPOSITORY,
  UserRepository,
} from 'src/app/modules/user/domain/interfaces/user-repository.interface';
import { AuthController } from './controllers/auth.controller';
import { LoginUseCase } from '../domain/use-cases/login.use-case';
import { RefreshSessionUseCase } from '../domain/use-cases/refresh-session.use-case';
import { LogoutUseCase } from '../domain/use-cases/logout.use-case';
import { PASSWORD_HASHER } from '../domain/interfaces/password-hasher.interface';
import { TOKEN_SERVICE } from '../domain/interfaces/token-service.interface';
import { ScryptPasswordHasherService } from '../infra/services/scrypt-password-hasher.service';
import { JwtTokenService } from '../infra/services/jwt-token.service';
import { JwtAuthGuard } from '../infra/guards/jwt-auth.guard';
import { RolesGuard } from '../infra/guards/roles.guard';
import { InitialUserSeedProvider } from '../infra/providers/initial-user-seed.provider';

@Module({
  imports: [ConfigModule, JwtModule.register({}), UserModule],
  controllers: [AuthController],
  providers: [
    {
      provide: PASSWORD_HASHER,
      useClass: ScryptPasswordHasherService,
    },
    {
      provide: TOKEN_SERVICE,
      useClass: JwtTokenService,
    },
    JwtTokenService,
    JwtAuthGuard,
    RolesGuard,
    InitialUserSeedProvider,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
    {
      provide: LoginUseCase,
      useFactory: (
        userRepository: UserRepository,
        passwordHasher: ScryptPasswordHasherService,
        tokenService: JwtTokenService,
      ) => new LoginUseCase(userRepository, passwordHasher, tokenService),
      inject: [USER_REPOSITORY, PASSWORD_HASHER, TOKEN_SERVICE],
    },
    {
      provide: RefreshSessionUseCase,
      useFactory: (
        userRepository: UserRepository,
        passwordHasher: ScryptPasswordHasherService,
        tokenService: JwtTokenService,
      ) =>
        new RefreshSessionUseCase(userRepository, passwordHasher, tokenService),
      inject: [USER_REPOSITORY, PASSWORD_HASHER, TOKEN_SERVICE],
    },
    {
      provide: LogoutUseCase,
      useFactory: (userRepository: UserRepository) =>
        new LogoutUseCase(userRepository),
      inject: [USER_REPOSITORY],
    },
  ],
  exports: [JwtAuthGuard, RolesGuard, JwtTokenService],
})
export class AuthModule {}
