import { Order } from "../../../domain/entities/order";
import { OrderStatus } from "../../../domain/valueObjects/orderStatus";

export class OrderMapper {
  static toDomain(doc: any): Order {
    return new Order(
      doc.id,
      doc.customerName,
      doc.phone,
      doc.garments,
      doc.status as OrderStatus
    );
  }

  static toPersistence(order: Order) {
    return {
      id: order.id,
      customerName: order.customerName,
      phone: order.phone,
      garments: order.garments,
      status: order.status,
    };
  }
}