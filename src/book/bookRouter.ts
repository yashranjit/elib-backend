import { Router } from "express";
import { createBook } from "./bookController.js";
const bookRouter = Router();

// api/books
bookRouter.post("/", createBook);

export default bookRouter;
