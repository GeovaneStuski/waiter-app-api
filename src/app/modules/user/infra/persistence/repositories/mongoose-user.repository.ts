import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User } from '../../../domain/entities/user.entity';
import { UserRole } from '../../../domain/entities/user-role.enum';
import {
  CreateUserData,
  UpdateUserRefreshTokenData,
  UserRepository,
} from '../../../domain/interfaces/user-repository.interface';
import { UserPersistence } from '../schemas/user.schema';

interface PersistedUserRecord {
  _id: Types.ObjectId | string;
  name: string;
  email: string;
  password_hash: string;
  role: UserRole;
  refresh_token_hash: string | null;
  created_at: Date;
  updated_at: Date | null;
  disabled_at: Date | null;
}

@Injectable()
export class MongooseUserRepository implements UserRepository {
  constructor(
    @InjectModel('User')
    private readonly userModel: Model<UserPersistence>,
  ) {}

  async findById(id: string): Promise<User | null> {
    const user = await this.userModel
      .findOne({ _id: id })
      .lean<PersistedUserRecord | null>();

    if (!user) {
      return null;
    }

    return this.toDomain(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.userModel
      .findOne({ email: email.toLowerCase() })
      .lean<PersistedUserRecord | null>();

    if (!user) {
      return null;
    }

    return this.toDomain(user);
  }

  async create(data: CreateUserData): Promise<User> {
    const user = new this.userModel(this.toPersistenceData(data));
    await user.save();

    const createdUser = await this.findById(String(user._id));

    if (!createdUser) {
      throw new Error('Created user could not be loaded');
    }

    return createdUser;
  }

  async updateRefreshToken(
    id: string,
    data: UpdateUserRefreshTokenData,
  ): Promise<User | null> {
    const updatedUser = await this.userModel.findOneAndUpdate(
      { _id: id },
      {
        refresh_token_hash: data.refreshTokenHash,
        updated_at: data.updatedAt,
      },
      { returnDocument: 'after' },
    );

    if (!updatedUser) {
      return null;
    }

    return this.findById(id);
  }

  private toPersistenceData(data: CreateUserData): {
    name: string;
    email: string;
    password_hash: string;
    role: UserRole;
  } {
    return {
      name: data.name,
      email: data.email.toLowerCase(),
      password_hash: data.passwordHash,
      role: data.role,
    };
  }

  private toDomain(user: PersistedUserRecord): User {
    return new User(
      String(user._id),
      user.name,
      user.email,
      user.password_hash,
      user.role,
      user.refresh_token_hash,
      user.created_at,
      user.updated_at,
      user.disabled_at,
    );
  }
}
