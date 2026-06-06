import { ProductRepository } from '../interface/product.interface';
import { Product } from '../entities/product.entity';
import { CreateProductDto } from '../../presentation/dtos/product.dto';

export class CreateProductUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  execute(createProductDto: CreateProductDto): Promise<Product> {
    return this.productRepository.create(createProductDto);
  }
}
