import mongoose from "mongoose";
import { setTimeout as delay } from "node:timers/promises";

mongoose.set("bufferCommands", false);
mongoose.connection.on("connected", () => console.log("Database connected successfully"));
mongoose.connection.on("disconnected", () => console.warn("Database disconnected"));

export const databaseReady = () => mongoose.connection.readyState === 1;

export default async function connectDB() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) throw new Error("MONGODB_URI is required");

  // Retry initial failures. Once connected, MongoDB's driver manages reconnection.
  for (;;) {
    try {
      await mongoose.connect(uri, { dbName: "resume-builder", serverSelectionTimeoutMS: 10000 });
      return;
    } catch (error) {
      console.error("MongoDB connection failed, retrying in 15s", error.code ?? error.name);
      await delay(15000);
    }
  }
}
