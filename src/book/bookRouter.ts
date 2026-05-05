import multer from "multer";
import { Router } from "express";
import { createBook, helloBook } from "./bookController.js";
//import authenticate from "../middlewares/authenticate.js";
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

bookRouter.get("/getthem", authenticate, helloBook);
// bookRouter.patch(
//    "/:bookId",
//    authenticate,
//    upload.fields([
//       { name: "coverImage", maxCount: 1 },
//       { name: "file", maxCount: 1 },
//    ]),
//    updateBook,
// );

export default bookRouter;
