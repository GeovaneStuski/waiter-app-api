import { UpdateCategoryDto } from '../../presentation/dtos/category.dto';
import { CategoryRepository } from '../interfaces/category.interface';

export class UpdateCategoryUseCase {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async execute(id: string, updateCategoryDto: UpdateCategoryDto) {
    return this.categoryRepository.update(id, updateCategoryDto);
  }
}
