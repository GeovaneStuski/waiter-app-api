import { Order, OrderProduct, OrderStatus } from '../entities/order.entity';

export interface FindOrdersFilters {
  offset: number;
  limit: number;
  search: string;
}

export interface CreateOrderData {
  table: string;
  status: OrderStatus;
  total: number;
  products: OrderProduct[];
}

export interface UpdateOrderData {
  table: string;
  status: OrderStatus;
  total: number;
  products: OrderProduct[];
  updatedAt: Date;
}

export const ORDER_REPOSITORY = Symbol('ORDER_REPOSITORY');

export interface OrderRepository {
  findAll(filters: FindOrdersFilters): Promise<Order[]>;
  findById(id: string): Promise<Order | null>;
  create(data: CreateOrderData): Promise<Order>;
  update(id: string, data: UpdateOrderData): Promise<Order | null>;
  delete(id: string): Promise<boolean>;
}
