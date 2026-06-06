import {
  Order,
  OrderProductInput,
  OrderStatus,
} from '../entities/order.entity';
import { OrderNotFoundError } from '../errors/order-not-found.error';
import { OrderRepository } from '../interfaces/order-repository.interface';
import { ProductRepository } from '../interfaces/product-repository.interface';
import { prepareOrderProducts } from './prepare-order-products';

export interface UpdateOrderUseCaseInput {
  id: string;
  table?: string;
  status?: OrderStatus;
  products?: OrderProductInput[];
}

export class UpdateOrderUseCase {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly productRepository: ProductRepository,
  ) {}

  async execute(input: UpdateOrderUseCaseInput): Promise<Order> {
    const existingOrder = await this.orderRepository.findById(input.id);

    if (!existingOrder) {
      throw new OrderNotFoundError();
    }

    let products = existingOrder.products;
    let total = existingOrder.total;

    if (input.products) {
      const preparedOrder = await prepareOrderProducts(
        this.productRepository,
        input.products,
      );

      products = preparedOrder.products;
      total = preparedOrder.total;
    }

    const updatedOrder = await this.orderRepository.update(input.id, {
      table: input.table ?? existingOrder.table,
      status: input.status ?? existingOrder.status,
      total,
      products,
      updatedAt: new Date(),
    });

    if (!updatedOrder) {
      throw new OrderNotFoundError();
    }

    return updatedOrder;
  }
}
