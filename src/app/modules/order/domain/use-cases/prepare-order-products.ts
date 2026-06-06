import { InvalidOrderProductsError } from '../errors/invalid-order-products.error';
import { OrderProduct, OrderProductInput } from '../entities/order.entity';
import { ProductRepository } from '../interfaces/product-repository.interface';

export interface PreparedOrderProducts {
  products: OrderProduct[];
  total: number;
}

export async function prepareOrderProducts(
  productRepository: ProductRepository,
  products: OrderProductInput[],
): Promise<PreparedOrderProducts> {
  const productIds = [...new Set(products.map((item) => item.product))];
  const existingProducts = await productRepository.findByIds(productIds);

  if (existingProducts.length !== productIds.length) {
    throw new InvalidOrderProductsError();
  }

  const productsById = new Map(
    existingProducts.map((product) => [product.id, product]),
  );

  const preparedProducts = products.map((item) => {
    const product = productsById.get(item.product);

    if (!product) {
      throw new InvalidOrderProductsError();
    }

    return new OrderProduct(product.id, item.quantity);
  });

  const total = products.reduce((sum, item) => {
    const product = productsById.get(item.product);

    if (!product) {
      return sum;
    }

    return sum + product.price * item.quantity;
  }, 0);

  return {
    products: preparedProducts,
    total,
  };
}
