import { Order } from "../entities/order";

export interface OrderRepository {
  create(order: Order): Promise<Order>;
  findAll(filters?: any): Promise<Order[]>;
  findById(id: string): Promise<Order | null>;
  update(order: Order): Promise<Order>;
  getStats(): Promise<any>;
}