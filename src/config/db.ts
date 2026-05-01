import mongoose from "mongoose";
import { config } from "./config.js";

const connectDB = async () => {
   try {
      mongoose.connection.on("connected", () => {
         console.log("Connected to database sucessfully");
      });

      mongoose.connection.on("error", (err) => {
         console.log("Error connecting to database\n", err);
      });
      await mongoose.connect(config.db_url as string);
   } catch (err) {
      console.log("Failed to connect to database\n", err);
      process.exit(1);
   }
};

export default connectDB;
