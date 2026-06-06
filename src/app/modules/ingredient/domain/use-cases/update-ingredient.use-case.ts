import { Ingredient } from '../entities/ingredient.entity';
import { IngredientNotFoundError } from '../errors/ingredient-not-found.error';
import { IngredientRepository } from '../interfaces/ingredient-repository.interface';

export interface UpdateIngredientUseCaseInput {
  id: string;
  name: string;
  icon: string;
}

export class UpdateIngredientUseCase {
  constructor(private readonly ingredientRepository: IngredientRepository) {}

  async execute(input: UpdateIngredientUseCaseInput): Promise<Ingredient> {
    const existingIngredient = await this.ingredientRepository.findById(
      input.id,
    );

    if (!existingIngredient) {
      throw new IngredientNotFoundError();
    }

    const updatedIngredient = await this.ingredientRepository.update(input.id, {
      icon: input.icon,
      name: input.name,
      updatedAt: new Date(),
    });

    if (!updatedIngredient) {
      throw new IngredientNotFoundError();
    }

    return updatedIngredient;
  }
}
