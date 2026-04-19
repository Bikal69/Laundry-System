import { OrderRepository } from "../../domain/repositories/orderRepository";
import { OrderStatus } from "../../domain/valueObjects/orderStatus";

export class UpdateOrderStatus {
  constructor(private repo: OrderRepository) {}

  async execute(id: string, status: OrderStatus) {
    const order = await this.repo.findById(id);
    if (!order) throw new Error("Order not found");

    order.updateStatus(status);
    return this.repo.update(order);
  }
}