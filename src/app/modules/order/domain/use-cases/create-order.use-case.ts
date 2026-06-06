import {
  Order,
  OrderProductInput,
  OrderStatus,
} from '../entities/order.entity';
import { OrderRepository } from '../interfaces/order-repository.interface';
import { ProductRepository } from '../interfaces/product-repository.interface';
import { prepareOrderProducts } from './prepare-order-products';

export interface CreateOrderUseCaseInput {
  table: string;
  status?: OrderStatus;
  products: OrderProductInput[];
}

export class CreateOrderUseCase {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly productRepository: ProductRepository,
  ) {}

  async execute(input: CreateOrderUseCaseInput): Promise<Order> {
    const { products, total } = await prepareOrderProducts(
      this.productRepository,
      input.products,
    );

    return this.orderRepository.create({
      table: input.table,
      status: input.status ?? OrderStatus.WAITING,
      total,
      products,
    });
  }
}
