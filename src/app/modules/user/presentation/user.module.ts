import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SeedInitialUserUseCase } from '../domain/use-cases/seed-initial-user.use-case';
import {
  USER_REPOSITORY,
  UserRepository,
} from '../domain/interfaces/user-repository.interface';
import { MongooseUserRepository } from '../infra/persistence/repositories/mongoose-user.repository';
import { UserSchema } from '../infra/persistence/schemas/user.schema';

@Module({
  imports: [MongooseModule.forFeature([{ name: 'User', schema: UserSchema }])],
  providers: [
    MongooseUserRepository,
    {
      provide: USER_REPOSITORY,
      useExisting: MongooseUserRepository,
    },
    {
      provide: SeedInitialUserUseCase,
      useFactory: (userRepository: UserRepository) =>
        new SeedInitialUserUseCase(userRepository),
      inject: [USER_REPOSITORY],
    },
  ],
  exports: [USER_REPOSITORY, SeedInitialUserUseCase],
})
export class UserModule {}
