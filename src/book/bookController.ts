import type { Response, Request, NextFunction } from "express";

export const createBook = async (
   req: Request,
   res: Response,
   next: NextFunction,
) => {
   // here we user will be able to upload files
   // for getting that kind of data we use multipart/form-data not json
   res.json({});
};
