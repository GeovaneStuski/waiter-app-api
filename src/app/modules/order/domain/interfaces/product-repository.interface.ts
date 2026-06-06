export interface ProductPrice {
  id: string;
  price: number;
}

export const PRODUCT_REPOSITORY = Symbol('PRODUCT_REPOSITORY');

export interface ProductRepository {
  findByIds(ids: string[]): Promise<ProductPrice[]>;
}
