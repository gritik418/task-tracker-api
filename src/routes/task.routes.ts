import { Router } from "express";
import {
  addTask,
  getTaskById,
  getTasks,
} from "../controllers/task.controller.js";

const router = Router();

router.post("/", addTask);

router.get("/", getTasks);

router.get("/:taskId", getTaskById);

export default router;
