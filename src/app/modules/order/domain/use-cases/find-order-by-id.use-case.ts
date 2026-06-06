import { Order } from '../entities/order.entity';
import { OrderNotFoundError } from '../errors/order-not-found.error';
import { OrderRepository } from '../interfaces/order-repository.interface';

export class FindOrderByIdUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(id: string): Promise<Order> {
    const order = await this.orderRepository.findById(id);

    if (!order) {
      throw new OrderNotFoundError();
    }

    return order;
  }
}
