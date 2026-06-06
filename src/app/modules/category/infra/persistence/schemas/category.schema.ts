import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

import mongoose, { HydratedDocument } from 'mongoose';

export type CategoryDocument = HydratedDocument<CategoryPersistence>;

@Schema()
export class CategoryPersistence {
  @Prop({ required: true, type: mongoose.Schema.Types.String })
  icon: string;

  @Prop({ required: true, type: mongoose.Schema.Types.String })
  name: string;

  @Prop({
    required: true,
    type: mongoose.Schema.Types.Date,
    default: Date.now(),
  })
  created_at: Date;

  @Prop({
    type: mongoose.Schema.Types.Date,
    default: null,
  })
  updated_at: Date | null;

  @Prop({
    type: mongoose.Schema.Types.Date,
    default: null,
  })
  disabled_at: Date | null;
}

export const CategorySchema = SchemaFactory.createForClass(CategoryPersistence);

CategorySchema.index({ name: 'text' });
