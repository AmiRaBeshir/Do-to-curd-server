const Task = require("../models/task");

// GET /tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({
      userId: req.user.id,
    });

    res.json(tasks);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// POST /tasks
const createTask = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    const task = await Task.create({
      title: req.body.title,
      dueDate: req.body.dueDate,
      priority: req.body.priority,
      userId: req.user.id,
    });

    res.json(task);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// PUT /tasks/:id
const updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      {
        title: req.body.title,
        dueDate: req.body.dueDate,
        priority: req.body.priority,
      },
      {
        returnDocument: "after",
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.json(task);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// PATCH /tasks/:id/status
const updateTaskStatus = async (req, res) => {
  try {
    const allowedStatuses = ["pending", "completed", "cancelled"];

    if (!allowedStatuses.includes(req.body.status)) {
      return res.status(400).json({
        message: "Invalid status",
      });
    }
    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      {
        status: req.body.status,
      },
      {
        returnDocument: "after",
      }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.json(task);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// DELETE /tasks/:id
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    res.json({
      message: "Task deleted successfully",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
};
