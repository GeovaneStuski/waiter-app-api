import { parseLimit } from 'src/utils/parse-limit';
import {
  FindProductFitlers,
  ProductRepository,
} from '../interface/product.interface';
import { parseOffset } from 'src/utils/parse-offset';
import { Product } from '../entities/product.entity';

export class FindAllProductsUseCase {
  constructor(private readonly productRepository: ProductRepository) {}

  execute({ limit, offset, search }: FindProductFitlers): Promise<Product[]> {
    return this.productRepository.findAll({
      search,
      limit: parseLimit(limit),
      offset: parseOffset(offset),
    });
  }
}
