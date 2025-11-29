import {
  getEventVendors,
  getVendorEvents,
  assignVendorToEvent,
  updateEventVendor,
  removeVendorFromEvent,
  removeVendorFromEventByIds,
} from '../services/eventVendor.service.js';
import { success } from '../utils/response.js';

/**
 * Get all vendors for an event
 * GET /api/events/:eventId/vendors
 */
export const getEventVendorsList = async (req, res, next) => {
  try {
    const vendors = await getEventVendors(req.params.eventId);
    return success(res, vendors);
  } catch (error) {
    return next(error);
  }
};

/**
 * Get all events for a vendor
 * GET /api/vendors/:vendorId/events
 */
export const getVendorEventsList = async (req, res, next) => {
  try {
    const events = await getVendorEvents(req.params.vendorId);
    return success(res, events);
  } catch (error) {
    return next(error);
  }
};

/**
 * Assign vendor to event
 * POST /api/events/:eventId/vendors
 */
export const assignVendor = async (req, res, next) => {
  try {
    const payload = {
      eventId: req.params.eventId,
      ...req.body,
    };
    const assignment = await assignVendorToEvent(payload);
    return success(res, assignment, 'Vendor assigned to event', 201);
  } catch (error) {
    return next(error);
  }
};

/**
 * Update vendor assignment
 * PATCH /api/events/:eventId/vendors/:id
 */
export const updateVendorAssignment = async (req, res, next) => {
  try {
    const updated = await updateEventVendor(req.params.id, req.body);
    return success(res, updated, 'Vendor assignment updated');
  } catch (error) {
    return next(error);
  }
};

/**
 * Remove vendor from event
 * DELETE /api/events/:eventId/vendors/:id
 */
export const removeVendor = async (req, res, next) => {
  try {
    await removeVendorFromEvent(req.params.id);
    return success(res, {}, 'Vendor removed from event', 204);
  } catch (error) {
    return next(error);
  }
};

/**
 * Remove vendor from event by vendor_id
 * DELETE /api/events/:eventId/vendors/vendor/:vendorId
 */
export const removeVendorById = async (req, res, next) => {
  try {
    await removeVendorFromEventByIds(req.params.eventId, req.params.vendorId);
    return success(res, {}, 'Vendor removed from event', 204);
  } catch (error) {
    return next(error);
  }
};

