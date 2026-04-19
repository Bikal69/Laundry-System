import mongoose from "mongoose";
import { createApp } from "./app";
import dotenv from "dotenv";

dotenv.config();
const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);

    const app = createApp();

    app.listen(3000, () => {
      console.log("🚀 Server running on port 3000");
    });
  } catch (error) {
    console.error("❌ Failed to start server", error);
    process.exit(1);
  }
};

startServer();