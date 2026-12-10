import mongoose from "mongoose";

// Schema defines the fields and validation rules for each task document.
const taskSchema = new mongoose.Schema(
  {
    // A short task name is required and trimmed to avoid accidental spaces.
    title: {
      type: String,
      required: [true, "Task title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"]
    },
    // Longer optional details about the task.
    description: {
      type: String,
      trim: true,
      default: ""
    },
    // New tasks are incomplete unless the client explicitly says otherwise.
    isCompleted: {
      type: Boolean,
      default: false
    },
    // Optional due date; null means no deadline has been set.
    dueDate: {
      type: Date,
      default: null
    }
  },
  {
    // Mongoose automatically adds createdAt and updatedAt timestamps.
    timestamps: true
  }
);

// Export the model used by route handlers to query MongoDB.
export default mongoose.model("Task", taskSchema);
