import {
  listGuests,
  createGuest,
  updateGuest,
  deleteGuest,
} from '../services/guest.service.js';
import { success } from '../utils/response.js';

export const getGuests = async (req, res, next) => {
  try {
    const guests = await listGuests(req.query.eventId);
    return success(res, guests);
  } catch (error) {
    return next(error);
  }
};

export const postGuest = async (req, res, next) => {
  try {
    const guest = await createGuest(req.body);
    return success(res, guest, 'Guest added', 201);
  } catch (error) {
    return next(error);
  }
};

export const patchGuest = async (req, res, next) => {
  try {
    const guest = await updateGuest(req.params.id, req.body);
    return success(res, guest, 'Guest updated');
  } catch (error) {
    return next(error);
  }
};

export const removeGuest = async (req, res, next) => {
  try {
    await deleteGuest(req.params.id);
    return success(res, {}, 'Guest removed', 204);
  } catch (error) {
    return next(error);
  }
};

