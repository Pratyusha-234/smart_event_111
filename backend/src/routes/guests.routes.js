import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import { allowRoles } from '../middlewares/role.middleware.js';
import {
  getGuests,
  postGuest,
  patchGuest,
  removeGuest,
} from '../controllers/guests.controller.js';

const router = Router();

router.use(authenticate);

router
  .route('/')
  .get(getGuests)
  .post(allowRoles('ADMIN', 'ORGANIZER'), postGuest);

router
  .route('/:id')
  .patch(allowRoles('ADMIN', 'ORGANIZER'), patchGuest)
  .delete(allowRoles('ADMIN', 'ORGANIZER'), removeGuest);

export default router;

