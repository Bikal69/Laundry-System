import { OrderStatus } from "../valueObjects/orderStatus";

export type Garment = {
  type: string;
  quantity: number;
  price: number;
};

export class Order {
  constructor(
    public id: string,
    public customerName: string,
    public phone: string,
    public garments: Garment[],
    public status: OrderStatus = OrderStatus.RECEIVED
  ) {}

  getTotal(): number {
    return this.garments.reduce(
      (sum, g) => sum + g.quantity * g.price,
      0
    );
  }

  updateStatus(status: OrderStatus) {
    this.status = status;
  }
}