import {
  listTasks,
  createTask,
  updateTask,
  deleteTask,
} from '../services/task.service.js';
import { success } from '../utils/response.js';

export const getTasks = async (req, res, next) => {
  try {
    const tasks = await listTasks(req.query.eventId);
    return success(res, tasks);
  } catch (error) {
    return next(error);
  }
};

export const postTask = async (req, res, next) => {
  try {
    const task = await createTask(req.body);
    return success(res, task, 'Task created', 201);
  } catch (error) {
    return next(error);
  }
};

export const patchTask = async (req, res, next) => {
  try {
    const task = await updateTask(req.params.id, req.body);
    return success(res, task, 'Task updated');
  } catch (error) {
    return next(error);
  }
};

export const removeTask = async (req, res, next) => {
  try {
    await deleteTask(req.params.id);
    return success(res, {}, 'Task removed', 204);
  } catch (error) {
    return next(error);
  }
};

