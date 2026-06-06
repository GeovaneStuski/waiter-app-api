import { Ingredient } from '../entities/ingredient.entity';

export interface FindIngredientFilters {
  offset: number;
  limit: number;
  search: string;
}

export interface CreateIngredientData {
  icon: string;
  name: string;
}

export interface UpdateIngredientData {
  icon: string;
  name: string;
  updatedAt: Date;
}

export const INGREDIENT_REPOSITORY = Symbol('INGREDIENT_REPOSITORY');

export interface IngredientRepository {
  findAll(filters: FindIngredientFilters): Promise<Ingredient[]>;
  findById(id: string): Promise<Ingredient | null>;
  create(data: CreateIngredientData): Promise<Ingredient>;
  update(id: string, data: UpdateIngredientData): Promise<Ingredient | null>;
  delete(id: string): Promise<boolean>;
}
