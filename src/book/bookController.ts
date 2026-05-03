import { type Response, type Request, type NextFunction, raw } from "express";
import cloudinary from "../config/cloudinary.js";
import createHttpError from "http-errors";

type MulterFiles = {
   coverImage?: Express.Multer.File[];
   file?: Express.Multer.File[];
};

export const createBook = async (
   req: Request,
   res: Response,
   next: NextFunction,
) => {
   // here we user will be able to upload files
   // for getting that kind of data we use multipart/form-data not json

   try {
      const files = req.files as MulterFiles; // files of the type MulterFiles

      // extract files safely
      const coverImage = files.coverImage?.[0];
      const bookFile = files.file?.[0];
      if (!coverImage) {
         return next(createHttpError(400, "Cover Image is required"));
      }
      if (!bookFile) {
         return next(createHttpError(400, "Book file is required"));
      }

      // extract info
      const coverFormat = coverImage.mimetype.split("/").at(-1);
      const bookFormat = bookFile.mimetype.split("/").at(-1);

      // upload

      const [coverUpload, fileUpload] = await Promise.all([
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

      // const coverUpload = await cloudinary.uploader.upload(coverImage.path, {
      //    filename_override: coverImage.filename,
      //    folder: "book-covers",
      //    format: coverFormat as string,
      // });
      // response
      res.json({
         message: "Book created succesfully",
         coverImageUrl: coverUpload.secure_url,
         coverImageId: coverUpload.public_id,
         fileUrl: fileUpload.secure_url,
         fileId: fileUpload.public_id,
      });
   } catch (err) {
      return next(createHttpError(500, "Error creating book"));
   }
};
