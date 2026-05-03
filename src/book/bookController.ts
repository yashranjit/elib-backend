import type { Response, Request, NextFunction } from "express";

export const createBook = async (
   req: Request,
   res: Response,
   next: NextFunction,
) => {
   res.json({});
};
