import z from "zod";
import { TaskPriority, TaskStatus } from "../types/index.js";

const createTaskSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters"),
  description: z.string().trim().optional(),
  status: z.enum(TaskStatus).optional(),
  priority: z.enum(TaskPriority).optional(),
});

const updateTaskSchema = createTaskSchema.partial();

export { createTaskSchema, updateTaskSchema };
