import express from "express";
import cors from "cors";
import { MongooseOrderRepository } from "./infrastructure/database/mongoose/mongooseOrderRepository";
import { CreateOrder } from "./application/usecases/createOrder";
import { UpdateOrderStatus } from "./application/usecases/updateOrderStatus";
import { GetOrders } from "./application/usecases/getOrders";
import { GetDashboard } from "./application/usecases/getDashboard";
import { OrderController } from "./infrastructure/http/controllers/orderController";
import { orderRoutes } from "./infrastructure/http/routes/orderRoutes";

export const createApp = () => {
  const app = express();
  app.use(express.json());
  app.use(cors({
    origin: ['http://localhost:5173','http://172.29.75.253:5173'], // Your Vite dev server address
  methods: ['GET', 'POST', 'PUT', 'DELETE','PATCH'],
  credentials: true
}));
  // Dependency Injection (Composition Root)
  const repo = new MongooseOrderRepository();

  const controller = new OrderController(
    new CreateOrder(repo),
    new UpdateOrderStatus(repo),
    new GetOrders(repo),
    new GetDashboard(repo)
  );

  app.use("/orders", orderRoutes(controller));
  app.use((err: any, req: any, res: any, next: any) => {
    res.status(400).json({
        message: err.message || "Something went wrong",
    });
});
  return app;
};