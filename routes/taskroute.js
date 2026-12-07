const express = require("express");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

const {
  getTasks,
  createTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
} = require("../controllers/taskController");

router.get("/", authMiddleware, getTasks);

router.post("/", authMiddleware, createTask);

router.put("/:id", authMiddleware, updateTask);
router.patch("/:id/status", authMiddleware, updateTaskStatus);

router.delete("/:id", authMiddleware, deleteTask);

module.exports = router;
