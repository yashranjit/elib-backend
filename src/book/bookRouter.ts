import multer from "multer";
import { Router } from "express";
import { createBook } from "./bookController.js";
import path from "path";
import { fileURLToPath } from "url";
const bookRouter = Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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
