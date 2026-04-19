import { OrderRepository } from "../../../domain/repositories/orderRepository";
import { Order } from "../../../domain/entities/order";
import { OrderModel } from "./orderModel";
import { OrderMapper } from "./orderMapper";

export class MongooseOrderRepository implements OrderRepository {

  async create(order: Order): Promise<Order> {
    const data = OrderMapper.toPersistence(order);
    await OrderModel.create(data);
    return order;
  }

  async findAll(filters: any): Promise<Order[]> {
    const docs = await OrderModel.find(filters);
    return docs.map(OrderMapper.toDomain);
  }

  async findById(id: string): Promise<Order | null> {
    const doc = await OrderModel.findOne({ id });
    if (!doc) return null;
    return OrderMapper.toDomain(doc);
  }

  async update(order: Order): Promise<Order> {
    const data = OrderMapper.toPersistence(order);
    await OrderModel.updateOne({ id: order.id }, data);
    return order;
  }

  async getStats(): Promise<any> {
    const docs = await OrderModel.find();

    const orders = docs.map(OrderMapper.toDomain);

    const totalRevenue = orders.reduce(
      (sum, o) => sum + o.getTotal(),
      0
    );

    const totalOrders = orders.length;

    const statusCounts: Record<string, number> = {};
    orders.forEach((o) => {
      statusCounts[o.status] = (statusCounts[o.status] || 0) + 1;
    });

    return { totalOrders, totalRevenue, statusCounts };
  }
}