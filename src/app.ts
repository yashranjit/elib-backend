import express from "express";
import globalErrorHandler from "./middlewares/globalErrorHandler.js";
const app = express();

// routes
// http methods: GET, POST, PUT, PATCH, DELETE
app.get("/", (req, res) => {
   res.json({ message: "Welcome to e library APIs." });
});

app.use(globalErrorHandler);

export default app;
