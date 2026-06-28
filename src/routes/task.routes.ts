import { Router } from "express";
import { addTask, getTasks } from "../controllers/task.controller.js";

const router = Router();

router.post("/", addTask);

router.get("/", getTasks);

export default router;
