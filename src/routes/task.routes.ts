import { Router } from "express";
import {
  addTask,
  getTaskById,
  getTasks,
  updateTask,
  deleteTask,
} from "../controllers/task.controller.js";

const router = Router();

router.post("/", addTask);

router.get("/", getTasks);

router.get("/:taskId", getTaskById);

router.patch("/:taskId", updateTask);

router.delete("/:taskId", deleteTask);

export default router;
