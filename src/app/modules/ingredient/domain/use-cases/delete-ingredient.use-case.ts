import { IngredientNotFoundError } from '../errors/ingredient-not-found.error';
import { IngredientRepository } from '../interfaces/ingredient-repository.interface';

export class DeleteIngredientUseCase {
  constructor(private readonly ingredientRepository: IngredientRepository) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.ingredientRepository.delete(id);

    if (!deleted) {
      throw new IngredientNotFoundError();
    }
  }
}
