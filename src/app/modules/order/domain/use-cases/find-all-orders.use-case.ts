import { parseOffset } from 'src/utils/parse-offset';
import { Order } from '../entities/order.entity';
import { OrderRepository } from '../interfaces/order-repository.interface';
import { parseLimit } from 'src/utils/parse-limit';

export interface FindAllOrdersUseCaseInput {
  offset?: number;
  limit?: number;
  search?: string;
}

export class FindAllOrdersUseCase {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(input: FindAllOrdersUseCaseInput): Promise<Order[]> {
    return this.orderRepository.findAll({
      offset: parseOffset(input.offset),
      limit: parseLimit(input.limit),
      search: input.search ?? '',
    });
  }
}
