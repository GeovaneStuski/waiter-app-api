import {
  Controller,
  Get,
  NotFoundException,
  Param,
  Query,
} from '@nestjs/common';
import { NotFoundProduct } from '../../domain/errors/not-found-product.error';
import { FindAllProductsUseCase } from '../../domain/use-cases/find-all-products.use-case';
import { FindProductByIdUseCase } from '../../domain/use-cases/find-product-by-id.use-case';

@Controller('product')
export class ProductController {
  constructor(
    private readonly findAllProductsUseCase: FindAllProductsUseCase,
    private readonly findProductByIdUseCase: FindProductByIdUseCase,
  ) {}
  @Get()
  async listProducts(
    @Query('search') search: string,
    @Query('limit') limit: number,
    @Query('offset') offset: number,
  ) {
    return this.handleDomainErrors(() =>
      this.findAllProductsUseCase.execute({
        search,
        limit,
        offset,
      }),
    );
  }

  @Get('/:productId')
  async findProduct(@Param('productId') productId: string) {
    return this.handleDomainErrors(() =>
      this.findProductByIdUseCase.execute(productId),
    );
  }

  private async handleDomainErrors<T>(operation: () => Promise<T>): Promise<T> {
    try {
      return await operation();
    } catch (error: unknown) {
      if (error instanceof NotFoundProduct) {
        throw new NotFoundException(error.message);
      }
      throw error;
    }
  }
}
