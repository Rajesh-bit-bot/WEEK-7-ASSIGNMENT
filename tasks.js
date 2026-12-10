import express from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";

const router = express.Router();

// Helper checks whether the supplied route ID is a valid Mongo ObjectId.
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// CREATE: POST /api/tasks
router.post("/", async (req, res, next) => {
  try {
    // Mongoose validates required fields and schema constraints.
    const task = await Task.create(req.body);
    res.status(201).location(`/api/tasks/${task._id}`).json(task);
  } catch (error) {
    next(error);
  }
});

// READ ALL: GET /api/tasks
// Optional query: /api/tasks?completed=true or ?completed=false
router.get("/", async (req, res, next) => {
  try {
    const filter = {};

    // Convert query string values into a boolean filter when supplied.
    if (req.query.completed === "true") filter.isCompleted = true;
    if (req.query.completed === "false") filter.isCompleted = false;

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
});

// READ ONE: GET /api/tasks/:id
router.get("/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "Invalid task ID" });
    }

    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});

// PARTIAL UPDATE: PATCH /api/tasks/:id
router.patch("/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "Invalid task ID" });
    }

    // Validators run so updates cannot bypass schema rules.
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
      omitUndefined: true
    });

    if (!task) return res.status(404).json({ error: "Task not found" });
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});

// FULL UPDATE: PUT /api/tasks/:id
// For this simple API, title is required for a replacement-style update.
router.put("/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "Invalid task ID" });
    }
    if (!req.body.title) {
      return res.status(400).json({ error: "title is required for PUT" });
    }

    const replacement = {
      title: req.body.title,
      description: req.body.description ?? "",
      isCompleted: req.body.isCompleted ?? false,
      dueDate: req.body.dueDate ?? null
    };

    const task = await Task.findOneAndReplace(
      { _id: req.params.id },
      replacement,
      { new: true, runValidators: true }
    );

    if (!task) return res.status(404).json({ error: "Task not found" });
    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});

// DELETE: DELETE /api/tasks/:id
router.delete("/:id", async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ error: "Invalid task ID" });
    }

    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });

    // 204 means deletion succeeded and there is no response body.
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
