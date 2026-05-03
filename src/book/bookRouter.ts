import path from "node:path";
import multer from "multer";
import { Router } from "express";
import { createBook } from "./bookController.js";
const bookRouter = Router();

const upload = multer({
   dest: path.resolve(__dirname, "../../public/data/uploads"),
   limits: { fileSize: 3e7 },
});

// api/books
bookRouter.post(
   "/",
   upload.fields([
      { name: "coverImage", maxCount: 1 },
      { name: "file", maxCount: 1 },
   ]),
   createBook,
);

export default bookRouter;
