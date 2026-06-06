import { CategoryRepository } from '../interfaces/category.interface';

export class FindCategoryUseCase {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async execute(id: string) {
    return this.categoryRepository.findById(id);
  }
}
