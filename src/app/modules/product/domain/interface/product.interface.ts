import { Product } from '../entities/product.entity';

export interface FindProductFitlers {
  search: string;
  limit: number;
  offset: number;
}

export interface CreateProductData {
  image_path: string;
  name: string;
  description: string;
  price: number;
  category: string;
  ingredients: string[];
}

export interface UpdateProductData {
  image_path: string;
  name: string;
  description: string;
  price: number;
  category: string;
  ingredients: string[];
}

export const PRODUCT_REPOSITORY = Symbol('PRODUCT_REPOSITORY');

export interface ProductRepository {
  findAll: (filters: FindProductFitlers) => Promise<Product[]>;
  findById: (id: string) => Promise<Product>;
  create: (data: CreateProductData) => Promise<Product>;
  update: (id: string, data: UpdateProductData) => Promise<Product | null>;
  delete: (id: string) => Promise<boolean>;
}
