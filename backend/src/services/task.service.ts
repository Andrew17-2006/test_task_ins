import { Task } from "../models";

export const createTask = async (
  title: string,
  description: string,
  status: string,
  userId: number
) => {
  return Task.create({
    title,
    description,
    status,
    userId,
  });
};

export const getTasks = async (
  userId: number,
  status?: string
) => {
  if (status) {
    return Task.findAll({
      where: {
        userId,
        status,
      },
    });
  }

  return Task.findAll({
    where: {
      userId,
    },
  });
};

export const updateTask = async (
  taskId: number,
  userId: number,
  data: {
    title?: string;
    description?: string;
    status?: string;
  }
) => {
  const task = await Task.findOne({
    where: {
      id: taskId,
      userId,
    },
  });

  if (!task) {
    throw new Error("Task not found");
  }

  await task.update(data);

  return task;
};

export const deleteTask = async (
  taskId: number,
  userId: number
) => {
  const task = await Task.findOne({
    where: {
      id: taskId,
      userId,
    },
  });

  if (!task) {
    throw new Error("Task not found");
  }

  await task.destroy();

  return {
    message: "Task deleted",
  };
};