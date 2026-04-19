import { OrderRepository } from "../../domain/repositories/orderRepository";

export class GetOrders {
  constructor(private repo: OrderRepository) {}

  async execute(query: any) {
    const filters: any = {};

    if (query.status) filters.status = query.status;
    if (query.phone) filters.phone = query.phone;

    if (query.customerName) {
      filters.customerName = {
        $regex: query.customerName,
        $options: "i", // case-insensitive
      };
    }

    return this.repo.findAll(filters);
}
}