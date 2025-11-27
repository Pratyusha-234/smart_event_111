import {
  listEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} from '../services/event.service.js';
import { success } from '../utils/response.js';

export const getEvents = async (req, res, next) => {
  try {
    const organizerId = req.query.organizerId || req.user?.id;
    const events = await listEvents(
      req.user?.role === 'ADMIN' ? null : organizerId
    );
    return success(res, events);
  } catch (error) {
    return next(error);
  }
};

export const getEvent = async (req, res, next) => {
  try {
    const event = await getEventById(req.params.id);
    return success(res, event);
  } catch (error) {
    return next(error);
  }
};

export const postEvent = async (req, res, next) => {
  try {
    const payload = { ...req.body, organizerId: req.user.id };
    const event = await createEvent(payload);
    return success(res, event, 'Event created', 201);
  } catch (error) {
    return next(error);
  }
};

export const patchEvent = async (req, res, next) => {
  try {
    const updated = await updateEvent(req.params.id, req.body);
    return success(res, updated, 'Event updated');
  } catch (error) {
    return next(error);
  }
};

export const removeEvent = async (req, res, next) => {
  try {
    await deleteEvent(req.params.id);
    return success(res, {}, 'Event deleted', 204);
  } catch (error) {
    return next(error);
  }
};

