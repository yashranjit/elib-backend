import express from "express";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";
import userRouter from "./user/userRoutes.js";
const app = express();
app.use(express.json());
// routes
// http methods: GET, POST, PUT, PATCH, DELETE
app.get("/", (req, res) => {
   res.json({ message: "Welcome to e library APIs." });
});
console.log("hello");
app.use("/api/users", userRouter);
console.log("hi");
app.use(globalErrorHandler);

export default app;
