import { parseLimit } from 'src/utils/parse-limit';
import {
  CategoryRepository,
  FindCategoryFilters,
} from '../interfaces/category.interface';
import { parseOffset } from 'src/utils/parse-offset';

export class FindAllCategoriesUseCase {
  constructor(private readonly categoryRepository: CategoryRepository) {}

  async execute({ limit, offset, search }: FindCategoryFilters) {
    return this.categoryRepository.findAll({
      limit: parseLimit(limit),
      offset: parseOffset(offset),
      search,
    });
  }
}
