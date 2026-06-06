import { Category } from '../entity/category.entity';

export interface FindCategoryFilters {
  offset: number;
  limit: number;
  search: string;
}

export interface CreateCategoryData {
  name: string;
  icon: string;
}

export interface UpdateCategoryData {
  name: string;
  icon: string;
}

export const CATEGORY_REPOSITORY = Symbol('CATEGORY_REPOSITORY');

export interface CategoryRepository {
  findAll: (filters: FindCategoryFilters) => Promise<Category[]>;
  findById: (categoryId: string) => Promise<Category | null>;
  create: (data: CreateCategoryData) => Promise<Category>;
  update: (id: string, data: UpdateCategoryData) => Promise<Category | null>;
  delete: (id: string) => Promise<boolean>;
}
