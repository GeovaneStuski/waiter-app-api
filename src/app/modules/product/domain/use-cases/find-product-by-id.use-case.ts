import { ProductRepository } from '../interface/product.interface';
import { Product } from '../entities/product.entity';

export class FindProductByIdUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  execute(id: string): Promise<Product> {
    return this.productRepository.findById(id);
  }
}
