import { Request, Response } from "express";

import * as taskService from "../services/task.service";

export const createTask = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      title,
      description,
      status,
    } = req.body;

    const task =
      await taskService.createTask(
        title,
        description,
        status,
        req.userId as number
      );

    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({
      message: (error as Error).message,
    });
  }
};

export const getTasks = async (
  req: Request,
  res: Response
) => {
  try {
    const { status } = req.query;

    const tasks =
      await taskService.getTasks(
        req.userId as number,
        status as string
      );

    res.json(tasks);
  } catch (error) {
    res.status(400).json({
      message: (error as Error).message,
    });
  }
};

export const updateTask = async (
  req: Request,
  res: Response
) => {
  try {
    const taskId = Number(req.params.id);

    const task =
      await taskService.updateTask(
        taskId,
        req.userId as number,
        req.body
      );

    res.json(task);
  } catch (error) {
    res.status(400).json({
      message: (error as Error).message,
    });
  }
};

export const deleteTask = async (
  req: Request,
  res: Response
) => {
  try {
    const taskId = Number(req.params.id);

    const result =
      await taskService.deleteTask(
        taskId,
        req.userId as number
      );

    res.json(result);
  } catch (error) {
    res.status(400).json({
      message: (error as Error).message,
    });
  }
};
