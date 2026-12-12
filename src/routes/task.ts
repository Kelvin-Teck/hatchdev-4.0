import express, { Request, Response } from "express";
import { authenticate } from "../middlewares/auth";
import Task from "../models/task";
import {
  createTask,
  deleteTask,
  editTask,
  getAllTasks,
  getSingleTask,
} from "../controllers/task";

const router = express.Router();

router.use(authenticate);

router
  .post("/create", createTask)
  .get("/tasks", getAllTasks)
  .get("/task/:id", getSingleTask)
  .patch("/task/:id", editTask)
  .delete("/task/:id", deleteTask);

export default router;
