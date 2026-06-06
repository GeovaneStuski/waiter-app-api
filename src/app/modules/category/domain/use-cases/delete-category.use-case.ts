import { CategoryRepository } from '../interfaces/category.interface';

export class DeleteCategoryUseCase {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async execute(id: string) {
    return this.categoryRepository.delete(id);
  }
}
