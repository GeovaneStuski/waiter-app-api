import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { InvalidOrderProductsError } from '../../domain/errors/invalid-order-products.error';
import { OrderNotFoundError } from '../../domain/errors/order-not-found.error';
import { CreateOrderUseCase } from '../../domain/use-cases/create-order.use-case';
import { DeleteOrderUseCase } from '../../domain/use-cases/delete-order.use-case';
import { FindAllOrdersUseCase } from '../../domain/use-cases/find-all-orders.use-case';
import { FindOrderByIdUseCase } from '../../domain/use-cases/find-order-by-id.use-case';
import { UpdateOrderUseCase } from '../../domain/use-cases/update-order.use-case';
import { CreateOrderDto, UpdateOrderDto } from '../dtos/order.dto';

@Controller('orders')
export class OrderController {
  constructor(
    private readonly findAllOrdersUseCase: FindAllOrdersUseCase,
    private readonly findOrderByIdUseCase: FindOrderByIdUseCase,
    private readonly createOrderUseCase: CreateOrderUseCase,
    private readonly updateOrderUseCase: UpdateOrderUseCase,
    private readonly deleteOrderUseCase: DeleteOrderUseCase,
  ) {}

  @Get()
  async listOrders(
    @Query('search') search: string,
    @Query('offset') offset: number,
    @Query('limit') limit: number,
  ) {
    return this.handleDomainErrors(() =>
      this.findAllOrdersUseCase.execute({ offset, limit, search }),
    );
  }

  @Get('/:orderId')
  async getOrder(@Param('orderId') orderId: string) {
    return this.handleDomainErrors(() =>
      this.findOrderByIdUseCase.execute(orderId),
    );
  }

  @Post()
  async createOrder(@Body() createOrderDto: CreateOrderDto) {
    return this.handleDomainErrors(() =>
      this.createOrderUseCase.execute(createOrderDto),
    );
  }

  @Put('/:orderId')
  async updateOrder(
    @Param('orderId') orderId: string,
    @Body() updateOrderDto: UpdateOrderDto,
  ) {
    return this.handleDomainErrors(() =>
      this.updateOrderUseCase.execute({
        id: orderId,
        ...updateOrderDto,
      }),
    );
  }

  @Delete('/:orderId')
  async deleteOrder(@Param('orderId') orderId: string) {
    await this.handleDomainErrors(() =>
      this.deleteOrderUseCase.execute(orderId),
    );
  }

  private async handleDomainErrors<T>(operation: () => Promise<T>): Promise<T> {
    try {
      return await operation();
    } catch (error: unknown) {
      if (error instanceof OrderNotFoundError) {
        throw new NotFoundException(error.message);
      }

      if (error instanceof InvalidOrderProductsError) {
        throw new BadRequestException(error.message);
      }

      throw error;
    }
  }
}
