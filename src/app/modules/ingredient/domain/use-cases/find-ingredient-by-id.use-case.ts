import { Ingredient } from '../entities/ingredient.entity';
import { IngredientNotFoundError } from '../errors/ingredient-not-found.error';
import { IngredientRepository } from '../interfaces/ingredient-repository.interface';

export class FindIngredientByIdUseCase {
  constructor(private readonly ingredientRepository: IngredientRepository) {}

  async execute(id: string): Promise<Ingredient> {
    const ingredient = await this.ingredientRepository.findById(id);

    if (!ingredient) {
      throw new IngredientNotFoundError();
    }

    return ingredient;
  }
}
