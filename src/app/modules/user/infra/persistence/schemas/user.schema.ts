import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { UserRole } from '../../../domain/entities/user-role.enum';

export type UserDocument = HydratedDocument<UserPersistence>;

@Schema()
export class UserPersistence {
  @Prop({ required: true, type: mongoose.Schema.Types.String })
  name: string;

  @Prop({ required: true, type: mongoose.Schema.Types.String, unique: true })
  email: string;

  @Prop({ required: true, type: mongoose.Schema.Types.String })
  password_hash: string;

  @Prop({
    required: true,
    enum: Object.values(UserRole),
    type: mongoose.Schema.Types.String,
  })
  role: UserRole;

  @Prop({ type: mongoose.Schema.Types.String, default: null })
  refresh_token_hash: string | null;

  @Prop({
    required: true,
    type: mongoose.Schema.Types.Date,
    default: Date.now(),
  })
  created_at: Date;

  @Prop({ type: mongoose.Schema.Types.Date, default: null })
  updated_at: Date | null;

  @Prop({ type: mongoose.Schema.Types.Date, default: null })
  disabled_at: Date | null;
}

export const UserSchema = SchemaFactory.createForClass(UserPersistence);
