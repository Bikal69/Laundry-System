import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000",
});

export const createOrder = (data: any) =>
  API.post("/orders", data);

export const getOrders = (params?: any) =>
  API.get("/orders", { params }); // 👈 important

export const updateStatus = (id: string, status: string) =>
  API.patch(`/orders/${id}/status`, { status });

export const getDashboard = () =>
  API.get("/orders/dashboard");