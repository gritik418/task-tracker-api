import { Router } from "express";
import {
  addTask,
  getTaskById,
  getTasks,
  updateTask,
} from "../controllers/task.controller.js";

const router = Router();

router.post("/", addTask);

router.get("/", getTasks);

router.get("/:taskId", getTaskById);

router.patch("/:taskId", updateTask);

export default router;
