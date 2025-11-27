import {
  listNotifications,
  markAsRead,
  createNotification,
} from '../services/notification.service.js';
import { success } from '../utils/response.js';

export const getNotifications = async (req, res, next) => {
  try {
    const notifications = await listNotifications(req.user.id);
    return success(res, notifications);
  } catch (error) {
    return next(error);
  }
};

export const markNotificationRead = async (req, res, next) => {
  try {
    const notification = await markAsRead(req.params.id);
    return success(res, notification, 'Notification read');
  } catch (error) {
    return next(error);
  }
};

export const createNotificationManual = async (req, res, next) => {
  try {
    const notification = await createNotification(req.body);
    return success(res, notification, 'Notification queued', 201);
  } catch (error) {
    return next(error);
  }
};

