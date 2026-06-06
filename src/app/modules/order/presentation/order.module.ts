import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CreateOrderUseCase } from '../domain/use-cases/create-order.use-case';
import { DeleteOrderUseCase } from '../domain/use-cases/delete-order.use-case';
import { FindAllOrdersUseCase } from '../domain/use-cases/find-all-orders.use-case';
import { FindOrderByIdUseCase } from '../domain/use-cases/find-order-by-id.use-case';
import { UpdateOrderUseCase } from '../domain/use-cases/update-order.use-case';
import {
  ORDER_REPOSITORY,
  OrderRepository,
} from '../domain/interfaces/order-repository.interface';
import {
  PRODUCT_REPOSITORY,
  ProductRepository,
} from '../domain/interfaces/product-repository.interface';
import { MongooseOrderRepository } from '../infra/persistence/repositories/mongoose-order.repository';
import { MongooseProductRepository } from '../infra/persistence/repositories/mongoose-product.repository';
import { OrderSchema } from '../infra/persistence/schemas/order.schema';
import { OrderController } from './controllers/order.controller';
import { ProductSchema } from '../../product/infra/persistence/schemas/product.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: 'Order', schema: OrderSchema },
      { name: 'Product', schema: ProductSchema },
    ]),
  ],
  controllers: [OrderController],
  providers: [
    MongooseOrderRepository,
    MongooseProductRepository,
    {
      provide: ORDER_REPOSITORY,
      useExisting: MongooseOrderRepository,
    },
    {
      provide: PRODUCT_REPOSITORY,
      useExisting: MongooseProductRepository,
    },
    {
      provide: FindAllOrdersUseCase,
      useFactory: (orderRepository: OrderRepository) =>
        new FindAllOrdersUseCase(orderRepository),
      inject: [ORDER_REPOSITORY],
    },
    {
      provide: FindOrderByIdUseCase,
      useFactory: (orderRepository: OrderRepository) =>
        new FindOrderByIdUseCase(orderRepository),
      inject: [ORDER_REPOSITORY],
    },
    {
      provide: CreateOrderUseCase,
      useFactory: (
        orderRepository: OrderRepository,
        productRepository: ProductRepository,
      ) => new CreateOrderUseCase(orderRepository, productRepository),
      inject: [ORDER_REPOSITORY, PRODUCT_REPOSITORY],
    },
    {
      provide: UpdateOrderUseCase,
      useFactory: (
        orderRepository: OrderRepository,
        productRepository: ProductRepository,
      ) => new UpdateOrderUseCase(orderRepository, productRepository),
      inject: [ORDER_REPOSITORY, PRODUCT_REPOSITORY],
    },
    {
      provide: DeleteOrderUseCase,
      useFactory: (orderRepository: OrderRepository) =>
        new DeleteOrderUseCase(orderRepository),
      inject: [ORDER_REPOSITORY],
    },
  ],
})
export class OrderModule {}
