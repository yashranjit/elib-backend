import { type Response, type Request, type NextFunction } from "express";
import fs from "node:fs";
import cloudinary from "../config/cloudinary.js";
import createHttpError from "http-errors";
import bookModel from "./bookModel.js";
import { Types } from "mongoose";
import type { AuthRequest } from "../middlewares/authenticate.js";

// u will recieve files from req object
// u want to store those details in an object
// because u are using typescript we need types everything we store
// for Multer file this is how we do
type MulterFiles = {
   coverImage?: Express.Multer.File[];
   file?: Express.Multer.File[];
};

export const createBook = async (
   req: AuthRequest,
   res: Response,
   next: NextFunction,
) => {
   // here we user will be able to upload files
   // for getting that kind of data we use multipart/form-data not json
   // title and genre are destructured
   const { title, genre } = req.body;
   if (!req.userId) {
      return next(createHttpError(401, "Unauthorized"));
   }
   const authorId = new Types.ObjectId(req.userId);
   // we will need this paths when we want to delete and assign
   let coverImagePath: string | undefined;
   let filePath: string | undefined;
   try {
      const files = req.files as MulterFiles; // files of the type MulterFiles

      // extract files safely
      const coverImage = files.coverImage?.[0];
      const bookFile = files.file?.[0];
      // if coverImage object is not present then do this
      if (!coverImage) {
         return next(createHttpError(400, "Cover Image is required"));
      }
      // if bookFile object is not present then do this
      if (!bookFile) {
         return next(createHttpError(400, "Book file is required"));
      }

      coverImagePath = coverImage.path;
      filePath = bookFile.path;

      // extract info - mime type we extract here
      const coverFormat = coverImage.mimetype.split("/").at(-1);
      const bookFormat = bookFile.mimetype.split("/").at(-1);

      // upload - now with the help of path and an object with details
      // using cloudinary we upload the files from the user
      const [coverUpload, bookFileUpload] = await Promise.all([
         cloudinary.uploader.upload(coverImage.path, {
            filename_override: coverImage.filename,
            folder: "book-covers",
            format: coverFormat as string,
         }),
         cloudinary.uploader.upload(bookFile.path, {
            filename_override: bookFile.filename,
            folder: "book-pdfs",
            resource_type: "raw",
            format: bookFormat as string,
         }),
      ]);
      // after uploading the files we create new book in db
      // with secure_urls
      // this way every book has its own author details
      // image, pdf - u get them through secure_url

      const newBook = await bookModel.create({
         title,
         genre,
         author: authorId,
         coverImage: {
            url: coverUpload.secure_url,
            public_id: coverUpload.public_id,
         },
         file: {
            url: bookFileUpload.secure_url,
            public_id: bookFileUpload.public_id,
         },
      });

      // response
      // u send the book _id stored in db
      // with the help of this u will be able to drag both image, pdf
      // indirectly u will get the book with that details
      res.status(201).json({
         message: "Book created succesfully",
         bookId: newBook._id,
      });
   } catch (err) {
      return next(createHttpError(500, "Error creating book"));
   } finally {
      //delete files saved in
      if (coverImagePath)
         await fs.promises.unlink(coverImagePath).catch(() => {});
      if (filePath) await fs.promises.unlink(filePath).catch(() => {});
   }
};

// with this route we will be able to
// change or modify book details
export const updateBook = async (
   req: AuthRequest,
   res: Response,
   next: NextFunction,
) => {
   const { title, genre } = req.body;
   const bookId = req.params.bookId;
   const files = req.files as MulterFiles | undefined;
   const coverImage = files?.coverImage?.[0];
   const bookFile = files?.file?.[0];
   let coverImagePath: string | undefined;
   let filePath: string | undefined;
   try {
      // auth check
      if (!req.userId) {
         return next(createHttpError(401, "Unauthorized"));
      }
      // find the book
      const book = await bookModel.findById(bookId);
      if (!book) {
         return next(createHttpError(404, "Book not found"));
      }
      if (book.author.toString() !== req.userId) {
         return next(createHttpError(403, "Unauthorized"));
      }

      if (title) book.title = title;
      if (genre) book.genre = genre;

      if (coverImage) {
         const coverFormat = coverImage.mimetype.split("/").at(-1);
         coverImagePath = coverImage.path;
         if (book.coverImage?.public_id) {
            await cloudinary.uploader.destroy(book.coverImage.public_id);
         }
         const coverUpload = await cloudinary.uploader.upload(coverImage.path, {
            filename_override: coverImage.filename,
            folder: "book-covers",
            format: coverFormat as string,
         });
         book.coverImage = {
            url: coverUpload.secure_url,
            public_id: coverUpload.public_id,
         };
      }
      if (bookFile) {
         const bookFormat = bookFile.mimetype.split("/").at(-1);
         filePath = bookFile.path;
         if (book.file?.public_id) {
            await cloudinary.uploader.destroy(book.file.public_id, {
               resource_type: "raw",
            });
         }
         const bookUpload = await cloudinary.uploader.upload(bookFile.path, {
            filename_override: bookFile.filename,
            folder: "book-pdfs",
            resource_type: "raw",
            format: bookFormat as string,
         });
         book.file = {
            url: bookUpload.secure_url,
            public_id: bookUpload.public_id,
         };
      }
      const updatedBook = await book.save();
      res.json({
         message: "Book updated successfully",
         book: updatedBook,
      });
   } catch (err) {
      return next(createHttpError(500, "Error updating"));
   } finally {
      if (coverImagePath)
         await fs.promises.unlink(coverImagePath).catch(() => {});
      if (filePath) await fs.promises.unlink(filePath).catch(() => {});
   }
};

export const listBooks = async (
   req: AuthRequest,
   res: Response,
   next: NextFunction,
) => {
   try {
      // for optimization add pagination
      const books = await bookModel.find();

      res.json(books);
   } catch (err) {
      return next(createHttpError(500, "Error getting books"));
   }
};

export const getSingleBook = async (
   req: AuthRequest,
   res: Response,
   next: NextFunction,
) => {
   const bookId = req.params.bookId;
   try {
      const book = await bookModel.findOne({ _id: bookId! });
      if (!book) {
         return next(createHttpError(404, "Book not found"));
      }
      res.json(book);
   } catch (err) {
      return next(createHttpError(500, "Error while getting book"));
   }
};

export const deleteBook = async (
   req: AuthRequest,
   res: Response,
   next: NextFunction,
) => {
   const userId = req.userId;
   const bookId = req.params.bookId;
   if (!userId) {
      return next(createHttpError(401, "Unauthorized"));
   }
   try {
      const book = await bookModel.findOne({ _id: bookId! });
      if (!book) {
         return next(createHttpError(404, "Book not found"));
      }

      if (book.author.toString() !== userId) {
         return next(createHttpError(403, "Unauthorized"));
      }
      await cloudinary.uploader
         .destroy(book.file.public_id, {
            resource_type: "raw",
         })
         .catch(() => {});
      await cloudinary.uploader
         .destroy(book.coverImage.public_id)
         .catch(() => {});
      await bookModel.deleteOne({ _id: bookId! });
      res.sendStatus(204);
   } catch (err) {
      return next(createHttpError(500, "Error deleting book"));
   }
};
