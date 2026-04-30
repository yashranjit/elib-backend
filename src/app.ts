import express from "express";

const app = express();

// routes
// http methods: GET, POST, PUT, PATCH, DELETE
app.get("/", (req, res) => {
  res.json({ message: "Welcome to e library APIs." });
});

export default app;
