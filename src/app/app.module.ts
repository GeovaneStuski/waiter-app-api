import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { moundMongoUrl } from 'src/utils/mount-mongo-url';

const dbUser = process.env.MONGO_INITDB_ROOT_USERNAME;
const dbPassword = process.env.MONGO_INITDB_ROOT_PASSWORD;

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      useFactory: () => ({
        uri: moundMongoUrl(dbUser, dbPassword),
      }),
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
