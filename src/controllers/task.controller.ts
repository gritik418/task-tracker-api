import type { Request, Response } from "express";
import { createTaskSchema } from "../validations/task.validation.js";
import z from "zod";
import Task from "../models/Task.js";

export const addTask = async (req: Request, res: Response) => {
  try {
    const data = req.body;
    const result = createTaskSchema.safeParse(data);

    if (!result.success) {
      const tree = z.flattenError(result.error);

      const errors: Record<string, string> = {};

      for (const [key, value] of Object.entries(tree.fieldErrors)) {
        if (errors[key]) continue;
        errors[key] = value.at(0) as string;
      }

      return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors,
      });
    }

    const task = await Task.create(result.data);

    return res.status(201).json({
      success: true,
      message: "Task created successfully.",
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};
