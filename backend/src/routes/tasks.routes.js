import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import { allowRoles } from '../middlewares/role.middleware.js';
import {
  getTasks,
  postTask,
  patchTask,
  removeTask,
} from '../controllers/tasks.controller.js';

const router = Router();

router.use(authenticate);

router
  .route('/')
  .get(getTasks)
  .post(allowRoles('ADMIN', 'ORGANIZER'), postTask);

router
  .route('/:id')
  .patch(allowRoles('ADMIN', 'ORGANIZER'), patchTask)
  .delete(allowRoles('ADMIN', 'ORGANIZER'), removeTask);

export default router;

