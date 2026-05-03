import express from "express";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";
import userRouter from "./user/userRoutes.js";
import bookRouter from "./book/bookRouter.js";
const app = express();
app.use(express.json());
// routes
// http methods: GET, POST, PUT, PATCH, DELETE
app.get("/", (req, res) => {
   res.json({ message: "Welcome to e library APIs." });
});

app.use("/api/users", userRouter);
app.use("/api/books", bookRouter);
app.use(globalErrorHandler);

export default app;
