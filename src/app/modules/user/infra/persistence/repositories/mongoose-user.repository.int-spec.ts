import { MongooseModule } from '@nestjs/mongoose';
import { Test, type TestingModule } from '@nestjs/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { UserRole } from 'src/app/modules/user/domain/entities/user-role.enum';
import { clearDatabase } from 'test/helpers/mongo-test';
import { getMongoTestUri } from 'test/helpers/test-env';
import { MongooseUserRepository } from './mongoose-user.repository';
import { UserSchema } from '../schemas/user.schema';

describe('MongooseUserRepository integration', () => {
  let moduleRef: TestingModule;
  let repository: MongooseUserRepository;

  beforeEach(async () => {
    moduleRef = await Test.createTestingModule({
      imports: [
        MongooseModule.forRoot(getMongoTestUri()),
        MongooseModule.forFeature([{ name: 'User', schema: UserSchema }]),
      ],
      providers: [MongooseUserRepository],
    }).compile();

    repository = moduleRef.get(MongooseUserRepository);
  });

  afterEach(async () => {
    await clearDatabase();
    if (moduleRef) {
      await moduleRef.close();
    }
  });

  it('creates a user and can load it by email', async () => {
    const email = `repo-${Date.now()}@test.com`;

    const createdUser = await repository.create({
      name: 'Repository User',
      email,
      passwordHash: 'hashed-password',
      role: UserRole.CHEF,
    });

    const loadedUser = await repository.findByEmail(email);

    expect(createdUser.email).toBe(email);
    expect(loadedUser).not.toBeNull();
    expect(loadedUser?.id).toBe(createdUser.id);
    expect(loadedUser?.role).toBe(UserRole.CHEF);
  });

  it('updates the stored refresh token hash', async () => {
    const email = `refresh-${Date.now()}@test.com`;

    const createdUser = await repository.create({
      name: 'Repository User',
      email,
      passwordHash: 'hashed-password',
      role: UserRole.ATTENDANT,
    });

    const updatedUser = await repository.updateRefreshToken(createdUser.id, {
      refreshTokenHash: 'hashed-refresh-token',
      updatedAt: new Date(),
    });

    expect(updatedUser?.refreshTokenHash).toBe('hashed-refresh-token');
  });
});
