import { db } from "../connection.js";

await db.createCollection("log", {
  capped: true,
  size: 1024 * 1024,
});

const logModel = db.collection("log");

export default logModel;
