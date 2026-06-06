import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  CreateOrderData,
  FindOrdersFilters,
  OrderRepository,
  UpdateOrderData,
} from '../../../domain/interfaces/order-repository.interface';
import { Order, OrderProduct } from '../../../domain/entities/order.entity';
import { OrderPersistence, OrderSchemaProduct } from '../schemas/order.schema';

interface PopulatedProductRecord {
  _id: Types.ObjectId | string;
}

interface PersistedOrderRecord {
  _id: Types.ObjectId | string;
  table: string;
  status: Order['status'];
  total: number;
  products: PersistedOrderProduct[];
  created_at: Date;
  updated_at: Date | null;
}

interface PersistedOrderProduct {
  product: PopulatedProductRecord | Types.ObjectId | string;
  quantity: number;
}

@Injectable()
export class MongooseOrderRepository implements OrderRepository {
  constructor(
    @InjectModel('Order')
    private readonly orderModel: Model<OrderPersistence>,
  ) {}

  async findAll(filters: FindOrdersFilters): Promise<Order[]> {
    const orders = await this.orderModel
      .find({
        table: { $regex: filters.search, $options: 'i' },
      })
      .sort({ created_at: -1 })
      .skip(filters.offset)
      .limit(filters.limit)
      .populate('products.product')
      .lean<PersistedOrderRecord[]>();

    return orders.map((order) => this.toDomain(order));
  }

  async findById(id: string): Promise<Order | null> {
    const order = await this.orderModel
      .findOne({ _id: id })
      .populate('products.product')
      .lean<PersistedOrderRecord | null>();

    if (!order) {
      return null;
    }

    return this.toDomain(order);
  }

  async create(data: CreateOrderData): Promise<Order> {
    const order = new this.orderModel(this.toPersistenceData(data));
    await order.save();

    const createdOrder = await this.findById(String(order._id));

    if (!createdOrder) {
      throw new Error('Created order could not be loaded');
    }

    return createdOrder;
  }

  async update(id: string, data: UpdateOrderData): Promise<Order | null> {
    const updated = await this.orderModel.findOneAndUpdate(
      { _id: id },
      this.toPersistenceData(data),
      { returnDocument: 'after' },
    );

    if (!updated) {
      return null;
    }

    return this.findById(id);
  }

  async delete(id: string): Promise<boolean> {
    const deletedOrder = await this.orderModel.findOneAndDelete({ _id: id });

    return Boolean(deletedOrder);
  }

  private toPersistenceData(data: CreateOrderData | UpdateOrderData): {
    table: string;
    status: Order['status'];
    total: number;
    products: OrderSchemaProduct[];
    updated_at?: Date;
  } {
    return {
      table: data.table,
      status: data.status,
      total: data.total,
      products: data.products.map((product) => ({
        product: product.productId,
        quantity: product.quantity,
      })),
      updated_at: 'updatedAt' in data ? data.updatedAt : undefined,
    };
  }

  private toDomain(order: PersistedOrderRecord): Order {
    return new Order(
      String(order._id),
      order.table,
      order.status,
      order.total,
      order.products.map(
        (product) =>
          new OrderProduct(this.mapProduct(product.product), product.quantity),
      ),
      order.created_at,
      order.updated_at,
    );
  }

  private mapProduct(
    product: PersistedOrderProduct['product'],
  ): { _id: string } | string {
    if (typeof product === 'string') {
      return product;
    }

    if (product instanceof Types.ObjectId) {
      return String(product);
    }

    return {
      _id: String(product._id),
    };
  }
}
