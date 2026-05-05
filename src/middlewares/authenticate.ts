import { type Request, type Response, type NextFunction } from "express";
import createHttpError from "http-errors";
import jwt from "jsonwebtoken";
import { config } from "../config/config.js";
export interface AuthRequest extends Request {
   userId?: string;
}

const authenticate = (req: AuthRequest, res: Response, next: NextFunction) => {
   const authHeader = req.headers.authorization;
   if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(createHttpError(401, "Unauthorized"));
   }
   const token = authHeader.split(" ")[1];
   try {
      const decoded = jwt.verify(token!, config.jwtSecret!);
      req.userId = decoded.sub as string;
      next();
   } catch (err) {
      return next(createHttpError(401, "Invalid token"));
   }
};

export default authenticate;
