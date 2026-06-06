import { Ingredient } from '../entities/ingredient.entity';
import { IngredientRepository } from '../interfaces/ingredient-repository.interface';

export interface CreateIngredientUseCaseInput {
  icon: string;
  name: string;
}

export class CreateIngredientUseCase {
  constructor(private readonly ingredientRepository: IngredientRepository) {}

  async execute(input: CreateIngredientUseCaseInput): Promise<Ingredient> {
    return this.ingredientRepository.create({
      icon: input.icon,
      name: input.name,
    });
  }
}
