import { OrderNotFoundError } from '../errors/order-not-found.error';
import { OrderRepository } from '../interfaces/order-repository.interface';

export class DeleteOrderUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.orderRepository.delete(id);

    if (!deleted) {
      throw new OrderNotFoundError();
    }
  }
}
