import { Request, Response } from "express";
import Task from "../models/task";
import myCache from "../config/cache";

export const createTask = async (req: Request, res: Response) => {
  const userId = req.user?.id;
  const { title, description, dueDate, priority, assigneeId } = req.body;

  if (!title || !description || !dueDate || !priority || !assigneeId) {
    return res.status(404).json({ message: "please enter all fields" });
  }

  const newTask = {
    title,
    description,
    dueDate,
    priority,
    assigneeId,
    assignerId: userId,
  };

  await Task.create(newTask);

  return res.status(201).json({ message: "Task created successfully" });
};

export const getAllTasks = async (req: Request, res: Response) => {
    const userId = req.user?.id;
    console.log(userId)
  const { priority } = req.query;

  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);
  const offset = (page - 1) * limit;

  if (priority) {
    const cacheKey = `p-tasks:${userId}:${String(priority)}:${page}:${limit}`;
    let priorityTasks = myCache.get(cacheKey);

    if (priorityTasks === undefined) {
      priorityTasks = await Task.findAll({
        where: { assignerId: userId, priority },
        limit,
        offset,
      });

      myCache.set(cacheKey, priorityTasks, 10000);
    }

    return res.status(200).json({
      message: "All tasks retrieved successfully",
      data: priorityTasks,
    });
  }

  const tasks = await Task.findAll({ limit, offset });

  return res
    .status(200)
    .json({ message: "All tasks retrieved successfully", data: tasks });
};

export const getSingleTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  // const userId = req.user?.id;

  const task = await Task.findOne({ where: { id } });

  return res
    .status(200)
    .json({ message: "task retrieved successfully", data: task });
};

export const editTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  const data = req.body;

  // validate it

  await Task.update(data, { where: { id } });
  return res.status(200).json({ message: "Task updated sucessfully" });
};

export const deleteTask = async (req: Request, res: Response) => {
  const { id } = req.params;

  const task = await Task.findOne({ where: { id } });

  if (!task)
    return res.status(404).json({ message: "This task does not exist" });

  await Task.destroy({ where: { id } });

  return res.status(200).json({ message: "This task has been deleted" });
};
