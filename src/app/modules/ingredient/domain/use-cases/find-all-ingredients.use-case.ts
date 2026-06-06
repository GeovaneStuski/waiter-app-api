import { parseOffset } from 'src/utils/parse-offset';
import { Ingredient } from '../entities/ingredient.entity';
import { IngredientRepository } from '../interfaces/ingredient-repository.interface';
import { parseLimit } from 'src/utils/parse-limit';

export interface FindAllIngredientsUseCaseInput {
  offset?: number;
  limit?: number;
  search?: string;
}

export class FindAllIngredientsUseCase {
  constructor(private readonly ingredientRepository: IngredientRepository) {}

  async execute(input: FindAllIngredientsUseCaseInput): Promise<Ingredient[]> {
    return this.ingredientRepository.findAll({
      offset: parseOffset(input.offset),
      limit: parseLimit(input.limit),
      search: input.search ?? '',
    });
  }
}
