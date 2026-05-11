import { ObjectId } from "mongodb";
import authorsModel from "./../../DB/models/authors.model.js";

export const createAuthor = async (req, res) => {
  try {
    const { name, nationality } = req.body;
    const author = await authorsModel.insertOne({ name, nationality });
    return res.status(201).json({ message: "Author Added", author });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error Adding Author", error: error.message });
  }
};
