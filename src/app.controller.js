import dotenv from "dotenv";
import { bookRouter, authorRouter, logRouter } from "./Modules/index.js";
import { connectDB } from "./DB/connection.js";
dotenv.config({ path: "./src/config/.env" });

export const bootstrap = async (app, express) => {
  await connectDB();
  app.use(express.json());
  app.use("/api/v1/book", bookRouter);
  app.use("/api/v1/author", authorRouter);
  app.use("/api/v1/log", logRouter);

  app.all("/*dummy", (req, res) => {
    res.status(404).json({ message: "Not Found" });
  });
};
