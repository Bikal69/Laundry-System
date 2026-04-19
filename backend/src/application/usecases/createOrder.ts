import { Order } from "../../domain/entities/order";
import { OrderRepository } from "../../domain/repositories/orderRepository";
import { v4 as uuidv4 } from "uuid";

export class CreateOrder {
  constructor(private repo: OrderRepository) {}

  async execute(data: any) {
    const order = new Order(
      uuidv4(),
      data.customerName,
      data.phone,
      data.garments
    );

    await this.repo.create(order);

    return {
      orderId: order.id,
      total: order.getTotal(),
    };
  }
}