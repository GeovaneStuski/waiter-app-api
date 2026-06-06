import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { ProductPersistence } from 'src/app/modules/product/infra/persistence/schemas/product.schema';
import { OrderStatus } from '../../../domain/entities/order.entity';

export type OrderDocument = HydratedDocument<OrderPersistence>;
export type OrderSchemaProduct = {
  product: string;
  quantity: number;
};

@Schema({ _id: false })
export class OrderProductPersistence {
  @Prop({
    required: true,
    ref: 'Product',
    type: mongoose.Schema.Types.ObjectId,
  })
  product: ProductPersistence;

  @Prop({ required: true, min: 1, type: mongoose.Schema.Types.Number })
  quantity: number;
}

export const OrderProductSchema = SchemaFactory.createForClass(
  OrderProductPersistence,
);

@Schema()
export class OrderPersistence {
  @Prop({ required: true, type: mongoose.Schema.Types.String })
  table: string;

  @Prop({
    required: true,
    enum: Object.values(OrderStatus),
    default: OrderStatus.WAITING,
    type: mongoose.Schema.Types.String,
  })
  status: OrderStatus;

  @Prop({ required: true, type: mongoose.Schema.Types.Double })
  total: number;

  @Prop({ required: true, type: [OrderProductSchema] })
  products: OrderProductPersistence[];

  @Prop({ type: mongoose.Schema.Types.Date, default: Date.now() })
  created_at: Date;

  @Prop({ type: mongoose.Schema.Types.Date, default: null })
  updated_at: Date | null;
}

export const OrderSchema = SchemaFactory.createForClass(OrderPersistence);

OrderSchema.index({ table: 'text' });
