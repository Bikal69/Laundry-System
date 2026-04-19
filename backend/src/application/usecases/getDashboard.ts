import { OrderRepository } from "../../domain/repositories/orderRepository";

export class GetDashboard {
  constructor(private repo: OrderRepository) {}

  async execute() {
    return this.repo.getStats();
  }
}