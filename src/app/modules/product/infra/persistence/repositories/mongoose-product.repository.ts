import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { ProductPersistence } from '../schemas/product.schema';
import {
  CreateProductData,
  FindProductFitlers,
  ProductRepository,
  UpdateProductData,
} from '../../../domain/interface/product.interface';
import { Product } from '../../../domain/entities/product.entity';
import { NotFoundProduct } from '../../../domain/errors/not-found-product.error';

interface ProductPersistenceRecord {
  _id: Types.ObjectId | string;
  image_path: string;
  name: string;
  description: string;
  price: number;
  category: Types.ObjectId | string;
  ingredients: Types.ObjectId[] | string[];
  created_at: Date;
  updated_at: Date | null;
  disabled_at: Date | null;
}

@Injectable()
export class MongooseProductRepository implements ProductRepository {
  constructor(
    @InjectModel('Product')
    private readonly productModel: Model<ProductPersistence>,
  ) {}
  async findAll({
    limit,
    offset,
    search,
  }: FindProductFitlers): Promise<Product[]> {
    const products = await this.productModel
      .find({ name: { $regex: search } })
      .sort({ created_at: -1 })
      .limit(limit)
      .skip(offset)
      .lean<ProductPersistenceRecord[]>();

    return products.map((product) => this.toDomain(product));
  }

  async findById(id: string): Promise<Product> {
    const product = await this.productModel.findById<ProductPersistenceRecord>({
      _id: id,
    });

    if (!product) {
      throw new NotFoundProduct();
    }

    return this.toDomain(product);
  }

  async create(data: CreateProductData): Promise<Product> {
    const product = new this.productModel(data);
    await product.save();

    const createdProduct = await this.findById(product.id);

    if (!createdProduct) {
      throw new Error('Created order could not be loaded');
    }

    return createdProduct;
  }

  async update(id: string, data: UpdateProductData): Promise<Product | null> {
    const updatedProduct = await this.productModel.findOneAndUpdate(
      { _id: id },
      this.toPersistence(data),
      { returnDocument: 'after' },
    );

    if (!updatedProduct) {
      return null;
    }

    return this.findById(updatedProduct.id);
  }

  async delete(id: string): Promise<boolean> {
    const deletedProduct = await this.productModel.findByIdAndDelete({
      _id: id,
    });

    return Boolean(deletedProduct);
  }

  private toPersistence(data: CreateProductData | UpdateProductData): {
    image_path: string;
    name: string;
    description: string;
    price: number;
    category: string;
    ingredients: string[];
  } {
    return {
      image_path: data.image_path,
      name: data.name,
      description: data.description,
      price: data.price,
      category: data.category,
      ingredients: data.ingredients,
    };
  }

  private toDomain(data: ProductPersistenceRecord): Product {
    return new Product(
      String(data._id),
      data.image_path,
      data.name,
      data.description,
      data.price,
      String(data.category),
      [],
      data.created_at,
      data.updated_at,
      data.disabled_at,
    );
  }
}
