import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import { allowRoles } from '../middlewares/role.middleware.js';
import {
  getEventVendorsList,
  getVendorEventsList,
  assignVendor,
  updateVendorAssignment,
  removeVendor,
  removeVendorById,
} from '../controllers/eventVendors.controller.js';

const router = Router();

router.use(authenticate);

// Get vendors for an event
router.get('/events/:eventId/vendors', getEventVendorsList);

// Get events for a vendor
router.get('/vendors/:vendorId/events', getVendorEventsList);

// Assign vendor to event
router.post(
  '/events/:eventId/vendors',
  allowRoles('ADMIN', 'ORGANIZER'),
  assignVendor
);

// Update vendor assignment
router.patch(
  '/events/:eventId/vendors/:id',
  allowRoles('ADMIN', 'ORGANIZER'),
  updateVendorAssignment
);

// Remove vendor from event by assignment ID
router.delete(
  '/events/:eventId/vendors/:id',
  allowRoles('ADMIN', 'ORGANIZER'),
  removeVendor
);

// Remove vendor from event by vendor ID
router.delete(
  '/events/:eventId/vendors/vendor/:vendorId',
  allowRoles('ADMIN', 'ORGANIZER'),
  removeVendorById
);

export default router;

