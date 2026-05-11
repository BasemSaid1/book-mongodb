import { Router } from "express";
import * as bookService from "./book.service.js";

const router = Router();

router.post("/createBook", bookService.createBook);
router.post("/createBooksIndex", bookService.createBooksIndex);
router.post("/insertBook", bookService.insertBook);
router.post("/insertManyBooks", bookService.insertManyBooks);
router.patch("/updateBook/:title", bookService.updateBook);
router.get("/getBookByTitle", bookService.getBookByTitle);
router.get("/getBooksByYear", bookService.getBooksByYear);
router.get("/getBooksByGenre", bookService.getBooksByGenre);
router.get("/skipLimit", bookService.skipLimit);
router.get("/yearInteger", bookService.yearInteger);
router.get("/excludeGenres", bookService.excludeGenres);
router.delete("/beforeYear", bookService.beforeYear);
router.get("/aggregate1", bookService.aggregate1);
router.get("/aggregate2", bookService.aggregate2);
router.get("/aggregate3", bookService.aggregate3);
router.get("/aggregate4", bookService.aggregate4);

export default router;
