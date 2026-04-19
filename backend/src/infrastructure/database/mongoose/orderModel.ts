import mongoose from "mongoose";

const garmentSchema = new mongoose.Schema({
  type: String,
  quantity: Number,
  price: Number,
});

const orderSchema = new mongoose.Schema({
  id: String,
  customerName: String,
  phone: String,
  garments: [garmentSchema],
  status: String,
});

export const OrderModel = mongoose.model("Order", orderSchema);