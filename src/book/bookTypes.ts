import type { Types } from "mongoose";

export interface Book {
   _id: string;
   title: string;
   author: Types.ObjectId;
   genre: string;
   coverImage: { url: string; public_id: string };
   file: { url: string; public_id: string };
   createdAt: Date;
   updatedAt: Date;
}
