import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";
import {
  getVendors,
  postVendor,
  getVendorById,
  patchVendor,
  removeVendor,
} from "../controllers/vendors.controller.js";
import { getVendorEventsList } from "../controllers/eventVendors.controller.js";

const router = Router();

router.use(authenticate);

router
  .route("/")
  .get(getVendors)
  .post(allowRoles("ADMIN", "ORGANIZER"), postVendor);

router
  .route("/:id")
  .get(getVendorById)
  .patch(allowRoles("ADMIN", "ORGANIZER"), patchVendor)
  .delete(allowRoles("ADMIN"), removeVendor);

// Get events for a vendor
router.get("/:vendorId/events", getVendorEventsList);

export default router;
