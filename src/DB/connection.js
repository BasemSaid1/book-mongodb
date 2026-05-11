import { MongoClient } from "mongodb";
import dotenv from "dotenv";
dotenv.config({ path: "./src/config/.env" });

const client = new MongoClient(process.env.DB_URL);
export const db = client.db("Assignment8");
export const connectDB = async () => {
  try {
    await client.connect();
    console.log("Connected to MongoDB successfully");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};
