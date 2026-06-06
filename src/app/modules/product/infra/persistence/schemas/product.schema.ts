import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument, Types } from 'mongoose';

export type ProductDocument = HydratedDocument<ProductPersistence>;

@Schema()
export class ProductPersistence {
  @Prop({
    type: String,
    required: true,
  })
  image_path: string;

  @Prop({
    type: String,
    required: true,
  })
  name: string;

  @Prop({
    type: String,
    required: false,
  })
  description: string;

  @Prop({
    type: Types.Double,
    required: true,
  })
  price: number;

  @Prop({
    required: true,
    ref: 'Category',
    type: Types.ObjectId,
  })
  category: Types.ObjectId;

  @Prop({
    required: false,
    ref: 'Ingredient',
    type: Types.ObjectId,
  })
  ingredients: Types.ObjectId;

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

export const ProductSchema = SchemaFactory.createForClass(ProductPersistence);

ProductSchema.index({ name: 'text' });
