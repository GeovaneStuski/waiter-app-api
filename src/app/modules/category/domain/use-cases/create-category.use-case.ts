import { CreateCategoryDto } from '../../presentation/dtos/category.dto';
import { CategoryRepository } from '../interfaces/category.interface';

export class CreateCategoryUseCase {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async execute(createCategoryDto: CreateCategoryDto) {
    return this.categoryRepository.create(createCategoryDto);
  }
}
