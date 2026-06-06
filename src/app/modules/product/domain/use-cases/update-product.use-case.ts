import { ProductRepository } from '../interface/product.interface';
import { Product } from '../entities/product.entity';
import { UpdateProductDto } from '../../presentation/dtos/product.dto';

export class UpdateProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  execute(updateProductDto: UpdateProductDto): Promise<Product> {
    return this.productRepository.create(updateProductDto);
  }
}
