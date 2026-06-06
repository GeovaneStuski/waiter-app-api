interface PopulatedOrderProduct {
  id?: string;
  _id?: string;
}

export enum OrderStatus {
  WAITING = 'WAITING',
  IN_PRODUCTION = 'IN_PRODUCTION',
  DONE = 'DONE',
}

export class OrderProduct {
  constructor(
    public readonly product: PopulatedOrderProduct | string,
    public readonly quantity: number,
  ) {}

  get productId(): string {
    if (typeof this.product === 'string') return this.product;
    return this.product.id ?? this.product._id ?? '';
  }
}

export class Order {
  constructor(
    public readonly id: string,
    public readonly table: string,
    public readonly status: OrderStatus,
    public readonly total: number,
    public readonly products: OrderProduct[],
    public readonly createdAt: Date,
    public readonly updatedAt: Date | null,
  ) {}
}

export interface OrderProductInput {
  product: string;
  quantity: number;
}
