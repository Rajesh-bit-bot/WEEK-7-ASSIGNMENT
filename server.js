// Load environment variables from .env before using process.env.
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import taskRoutes from "./routes/tasks.js";
import { notFoundHandler, errorHandler } from "./middleware/errors.js";

const app = express();

// Parse incoming JSON request bodies.
app.use(express.json());

// Simple endpoint to verify that the server is running.
app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", message: "Task API is running" });
});

// All task endpoints are grouped under /api/tasks.
app.use("/api/tasks", taskRoutes);

// Return a consistent response for unknown routes and unexpected errors.
app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 5001;
const MONGODB_URI = process.env.MONGODB_URI;

// Connect to MongoDB first; only start listening after a successful connection.
mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server listening at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
