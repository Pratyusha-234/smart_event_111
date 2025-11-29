import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";
import {
  getEvents,
  getEvent,
  postEvent,
  patchEvent,
  removeEvent,
} from "../controllers/events.controller.js";
import {
  getEventVendorsList,
  assignVendor,
  updateVendorAssignment,
  removeVendor,
  removeVendorById,
} from "../controllers/eventVendors.controller.js";
import { eventSchema, eventUpdateSchema } from "../validators/event.schema.js";
import { validate } from "../middlewares/validator.middleware.js";

const router = Router();

router.use(authenticate);

router
  .route("/")
  .get(getEvents)
  .post(allowRoles("ADMIN", "ORGANIZER"), validate(eventSchema), postEvent);

router
  .route("/:id")
  .get(getEvent)
  .patch(
    allowRoles("ADMIN", "ORGANIZER"),
    validate(eventUpdateSchema),
    patchEvent
  )
  .delete(allowRoles("ADMIN"), removeEvent);

// Event Vendors routes
router.get("/:eventId/vendors", getEventVendorsList);
router.post(
  "/:eventId/vendors",
  allowRoles("ADMIN", "ORGANIZER"),
  assignVendor
);
router.patch(
  "/:eventId/vendors/:id",
  allowRoles("ADMIN", "ORGANIZER"),
  updateVendorAssignment
);
router.delete(
  "/:eventId/vendors/:id",
  allowRoles("ADMIN", "ORGANIZER"),
  removeVendor
);
router.delete(
  "/:eventId/vendors/vendor/:vendorId",
  allowRoles("ADMIN", "ORGANIZER"),
  removeVendorById
);

export default router;
