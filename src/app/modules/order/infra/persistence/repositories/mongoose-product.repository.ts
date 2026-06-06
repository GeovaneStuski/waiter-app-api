import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  ProductPrice,
  ProductRepository,
} from '../../../domain/interfaces/product-repository.interface';
import { ProductPersistence } from 'src/app/modules/product/infra/persistence/schemas/product.schema';

interface PersistedProductRecord {
  _id: Types.ObjectId | string;
  price: number;
}

@Injectable()
export class MongooseProductRepository implements ProductRepository {
  constructor(
    @InjectModel('Product')
    private readonly productModel: Model<ProductPersistence>,
  ) {}

  async findByIds(ids: string[]): Promise<ProductPrice[]> {
    const products = await this.productModel
      .find({
        _id: { $in: ids },
      })
      .lean<PersistedProductRecord[]>();

    return products.map((product) => ({
      id: String(product._id),
      price: product.price,
    }));
  }
}
