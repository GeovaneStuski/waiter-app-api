import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { moundMongoUrl } from 'src/utils/mount-mongo-url';
import { AuthModule } from './modules/auth/presentation/auth.module';
import { CategoryModule } from './modules/category/presentation/category.module';
import { IngredientModule } from './modules/ingredient/presentation/ingredient.module';
import { OrderModule } from './modules/order/presentation/order.module';
import { ProductModule } from './modules/product/presentation/product.module';
import { UserModule } from './modules/user/presentation/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: moundMongoUrl({
          user: configService.get<string>('MONGO_INITDB_ROOT_USERNAME'),
          password: configService.get<string>('MONGO_INITDB_ROOT_PASSWORD'),
          host: configService.get<string>('MONGO_HOST'),
          port: configService.get<string>('MONGO_PORT'),
          database: configService.get<string>('MONGO_DB'),
        }),
      }),
    }),
    UserModule,
    AuthModule,
    CategoryModule,
    IngredientModule,
    OrderModule,
    ProductModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
