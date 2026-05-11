import { ObjectId } from "mongodb";
import booksModel from "./../../DB/models/book.model.js";

export const createBook = async (req, res) => {
  try {
    const book = await booksModel.insertOne(req.body);
    return res.status(201).json({ ok: 1 });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error Adding Book", error: error.message });
  }
};

export const createBooksIndex = async (req, res) => {
  try {
    const bookIndex = await booksModel.createIndex({ title: 1 });

    return res.status(200).json(bookIndex);
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error creating index", error: error.message });
  }
};

export const insertBook = async (req, res) => {
  try {
    const { title, author, year, genres } = req.body;

    if (!title) {
      return res.status(400).json({ message: "title is required" });
    }

    const result = await booksModel.insertOne({
      title,
      author,
      year,
      genres,
    });

    return res.status(200).json({
      message: "Book inserted successfully",
      result,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error inserting book", error: error.message });
  }
};

export const insertManyBooks = async (req, res) => {
  try {
    const books = req.body;

    if (!Array.isArray(books) || books.length < 3) {
      return res
        .status(400)
        .json({ message: "please provide at least 3 books" });
    }

    const result = await booksModel.insertMany(books);

    return res.status(200).json({
      message: "Books inserted successfully",
      result,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error inserting books", error: error.message });
  }
};

export const updateBook = async (req, res) => {
  try {
    const { title } = req.params;
    const { year } = req.body;

    if (!title) {
      return res.status(400).json({ message: "title is required" });
    }
    if (!year) {
      return res.status(400).json({ message: "year is required" });
    }

    const result = await booksModel.updateOne({ title }, { $set: { year } });
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Book not found" });
    }
    return res
      .status(200)
      .json({ message: "Book updated successfully", result });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error updating book", error: error.message });
  }
};

export const getBookByTitle = async (req, res) => {
  try {
    const { title } = req.query;

    const book = await booksModel.findOne({ title });

    if (!book) {
      return res.status(404).json({ message: "book not found" });
    }

    return res.status(200).json({
      message: "Book found",
      book,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error finding book", error: error.message });
  }
};

export const getBooksByYear = async (req, res) => {
  try {
    const { from, to } = req.query;

    const books = await booksModel
      .find({
        year: {
          $gte: parseInt(from),
          $lte: parseInt(to),
        },
      })
      .toArray();

    return res.status(200).json({
      message: "Books found",
      books,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error finding books", error: error.message });
  }
};

export const getBooksByGenre = async (req, res) => {
  try {
    const { genre } = req.query;

    const books = await booksModel
      .find({
        genres: genre,
      })
      .toArray();

    return res.status(200).json({
      message: "Books found",
      books,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error finding books", error: error.message });
  }
};

export const skipLimit = async (req, res) => {
  try {
    const books = await booksModel
      .find({})
      .skip(parseInt(2))
      .limit(parseInt(3))
      .sort({ year: -1 })
      .toArray();
    return res.status(200).json({
      message: "Books found",
      books,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error finding books", error: error.message });
  }
};

export const yearInteger = async (req, res) => {
  try {
    const books = await booksModel.find({ year: { $type: "int" } }).toArray();
    return res.status(200).json({
      message: "Books found",
      books,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error finding books", error: error.message });
  }
};

export const excludeGenres = async (req, res) => {
  try {
    const books = await booksModel
      .find({
        genres: { $nin: ["Horror", "Science Fiction"] },
      })
      .toArray();

    return res.status(200).json({
      message: "Books found",
      books,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error finding books", error: error.message });
  }
};

export const beforeYear = async (req, res) => {
  try {
    const { year } = req.query;

    const books = await booksModel.deleteMany({
      year: { $lt: parseInt(year) },
    });

    return res.status(200).json({
      message: "Books found",
      books,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error finding books", error: error.message });
  }
};

export const aggregate1 = async (req, res) => {
  try {
    const books = await booksModel
      .aggregate([
        {
          $match: { year: { $gt: 2000 } },
        },
        {
          $sort: { year: -1 },
        },
      ])
      .toArray();
    return res.status(200).json({
      message: "Books found",
      books,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error finding books", error: error.message });
  }
};

export const aggregate2 = async (req, res) => {
  try {
    const books = await booksModel
      .aggregate([
        {
          $match: { year: { $gt: 2000 } },
        },
        {
          $project: {
            _id: 0,
            title: 1,
            author: 1,
            year: 1,
          },
        },
      ])
      .toArray();

    return res.status(200).json({
      message: "Books found",
      books,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error fetching books", error: error.message });
  }
};

export const aggregate3 = async (req, res) => {
  try {
    const books = await booksModel
      .aggregate([
        {
          $unwind: "$genres",
        },
        {
          $project: {
            _id: 0,
            title: 1,
            genres: 1,
          },
        },
      ])
      .toArray();

    return res.status(200).json({
      message: "Books found",
      books,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error fetching books", error: error.message });
  }
};

export const aggregate4 = async (req, res) => {
  try {
    const books = await booksModel
      .aggregate([
        {
          $lookup: {
            from: "books",
            localField: "book_id",
            foreignField: "_id",
            as: "book_details",
          },
        },
      ])
      .toArray();

    return res.status(200).json({
      message: "Books found",
      books,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error fetching books", error: error.message });
  }
};
