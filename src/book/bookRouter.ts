import multer from "multer";
import { Router } from "express";
import {
   createBook,
   getSingleBook,
   helloBook,
   listBooks,
   updateBook,
} from "./bookController.js";
import path from "path";
import { fileURLToPath } from "url";
import authenticate from "../middlewares/authenticate.js";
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
   authenticate,
   upload.fields([
      { name: "coverImage", maxCount: 1 },
      { name: "file", maxCount: 1 },
   ]),
   createBook,
);
bookRouter.patch(
   "/",
   authenticate,
   upload.fields([
      { name: "coverImage", maxCount: 1 },
      { name: "file", maxCount: 1 },
   ]),
   updateBook,
);
bookRouter.get("/", listBooks);
bookRouter.get("/:bookId", getSingleBook);

bookRouter.get("/getthem", authenticate, helloBook);

export default bookRouter;
