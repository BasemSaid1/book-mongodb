import { ObjectId } from "mongodb";
import logModel from "./../../DB/models/log.model.js";

export const createCappedLog = async (req, res) => {
  try {
    const { message } = req.body;

    const isCapped = await logModel.isCapped();

    if (!isCapped) {
      return res.status(400).json({
        message: "logs collection is not capped",
      });
    }

    const log = await logModel.insertOne({ message });

    return res.status(201).json({
      message: "Capped Log Added",
      log,
      ok: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error Adding Capped Log",
      error: error.message,
    });
  }
};

export const insertLog = async (req, res) => {
  try {
    const { book_id, action } = req.body;

    const result = await logModel.insertOne({ book_id, action });

    return res.status(200).json({
      message: "Log inserted successfully",
      result,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error inserting log", error: error.message });
  }
};
