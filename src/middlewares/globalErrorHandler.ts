import { type Request, type Response, type NextFunction } from "express";
import { HttpError } from "http-errors";
import { config } from "../config/config.js";

// global error handler
const globalErrorHandler = (
   err: HttpError,
   req: Request,
   res: Response,
   next: NextFunction,
) => {
   const statusCode = err.statusCode || 500;

   return res.status(statusCode).json({
      message: err.message,
      //errorStack: err.stack, // u should not fo in production, u should only do in development
      errorStack: config.env === "development" ? err.stack : "",
   });
};
export default globalErrorHandler;
