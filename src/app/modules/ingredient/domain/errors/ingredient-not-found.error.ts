export class IngredientNotFoundError extends Error {
  constructor(message = 'Ingredient not found') {
    super(message);
    this.name = 'IngredientNotFoundError';
  }
}
