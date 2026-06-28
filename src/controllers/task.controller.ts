import type { Request, Response } from "express";
import {
  createTaskSchema,
  updateTaskSchema,
} from "../validations/task.validation.js";
import z from "zod";
import Task from "../models/Task.js";
import type { SortOrder } from "mongoose";
import mongoose from "mongoose";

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

export const getTasks = async (req: Request, res: Response) => {
  try {
    const { status, priority, search, sort = "newest" } = req.query;

    const query: any = {};

    if (status) query.status = status;
    if (priority) query.priority = priority;

    if (search) {
      query.title = {
        $regex: search,
        $options: "i",
      };
    }

    const sortOption: Record<string, SortOrder> =
      sort === "oldest" ? { createdAt: 1 } : { createdAt: -1 };

    const tasks = await Task.find(query).sort(sortOption);

    return res.status(200).json({
      success: true,
      message: "Tasks fetched successfully.",
      data: tasks,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export const getTaskById = async (req: Request, res: Response) => {
  try {
    const { taskId } = req.params;

    if (typeof taskId !== "string" || !taskId)
      return res.status(400).json({
        success: false,
        message: "Invalid task id.",
      });

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task id.",
      });
    }

    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task fetched successfully.",
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export const updateTask = async (req: Request, res: Response) => {
  try {
    const { taskId } = req.params;

    if (typeof taskId !== "string" || !taskId) {
      return res.status(400).json({
        success: false,
        message: "Invalid task id.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task id.",
      });
    }

    const data = req.body;
    const result = updateTaskSchema.safeParse(data);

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

    const task = await Task.findByIdAndUpdate(taskId, result.data, {
      new: true,
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task updated successfully.",
      data: task,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  try {
    const { taskId } = req.params;

    if (typeof taskId !== "string" || !taskId) {
      return res.status(400).json({
        success: false,
        message: "Invalid task id.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid task id.",
      });
    }

    const task = await Task.findByIdAndDelete(taskId);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Task deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};
