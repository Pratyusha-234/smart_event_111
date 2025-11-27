import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import { allowRoles } from '../middlewares/role.middleware.js';
import {
  getNotifications,
  markNotificationRead,
  createNotificationManual,
} from '../controllers/notifications.controller.js';

const router = Router();

router.use(authenticate);

router.get('/', getNotifications);
router.patch('/:id/read', markNotificationRead);
router.post('/test', allowRoles('ADMIN'), createNotificationManual);

export default router;

