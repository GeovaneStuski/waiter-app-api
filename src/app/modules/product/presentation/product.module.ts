import { Module } from '@nestjs/common';
import { ProductController } from './controllers/product.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductSchema } from '../infra/persistence/schemas/product.schema';
import { MongooseProductRepository } from '../infra/persistence/repositories/mongoose-product.repository';
import {
  PRODUCT_REPOSITORY,
  ProductRepository,
} from '../domain/interface/product.interface';
import { FindAllProductsUseCase } from '../domain/use-cases/find-all-products.use-case';
import { FindProductByIdUseCase } from '../domain/use-cases/find-product-by-id.use-case';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: 'Product', schema: ProductSchema }]),
  ],
  controllers: [ProductController],
  providers: [
    MongooseProductRepository,
    {
      provide: PRODUCT_REPOSITORY,
      useExisting: MongooseProductRepository,
    },
    {
      provide: FindAllProductsUseCase,
      useFactory: (productRepository: ProductRepository) =>
        new FindAllProductsUseCase(productRepository),
      inject: [PRODUCT_REPOSITORY],
    },
    {
      provide: FindProductByIdUseCase,
      useFactory: (productRepository: ProductRepository) =>
        new FindProductByIdUseCase(productRepository),
      inject: [PRODUCT_REPOSITORY],
    },
  ],
})
export class ProductModule {}
