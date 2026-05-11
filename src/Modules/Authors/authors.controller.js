import { Router } from "express";
import * as authorsService from "./authors.service.js";

const router = Router();

router.post("/createAuthor", authorsService.createAuthor);

export default router;
