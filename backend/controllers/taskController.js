const Task = require("../models/Task");

// Create Task
exports.createTask = async (req, res) => {
  try {
    if (!req.body.title) {
      return res.status(400).json({ message: "Title is required" });
    }

    const task = await Task.create({
      title: req.body.title,
      description: req.body.description || "",
      user: req.user.id, // Must match schema field
    });

    res.status(201).json({ message: "Task created", task });
  } catch (error) {
    console.error("Create Task Error:", error.message);
    res.status(500).json({ message: "Error creating task", error: error.message });
  }
};

// Get User Tasks
exports.getMyTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user.id });
    res.status(200).json(tasks);
  } catch (error) {
    console.error("Get Tasks Error:", error.message);
    res.status(500).json({ message: "Error fetching tasks", error: error.message });
  }
};

// Update Task
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found or not authorized" });
    }

    res.status(200).json({ message: "Task updated", task });
  } catch (error) {
    console.error("Update Task Error:", error.message);
    res.status(500).json({ message: "Error updating task", error: error.message });
  }
};

// Delete Task
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });

    if (!task) {
      return res.status(404).json({ message: "Task not found or not authorized" });
    }

    res.status(200).json({ message: "Task deleted" });
  } catch (error) {
    console.error("Delete Task Error:", error.message);
    res.status(500).json({ message: "Error deleting task", error: error.message });
  }
};
