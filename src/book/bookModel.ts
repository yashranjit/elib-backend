import mongoose from "mongoose";
import type { Book } from "./bookTypes.js";

const bookSchema = new mongoose.Schema(
   {
      title: { type: String, required: true },
      author: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "User",
         required: true,
      },
      genre: { type: String, required: true },
      coverImage: {
         url: { type: String, required: true },
         public_id: { type: String, required: true },
      },
      file: {
         url: { type: String, required: true },
         public_id: { type: String, required: true },
      },
   },
   { timestamps: true },
);

export default mongoose.model<Book>("Book", bookSchema);
