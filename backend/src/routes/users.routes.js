import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import { allowRoles } from '../middlewares/role.middleware.js';
import {
  getMe,
  updateMe,
  getUsers,
  updateUser,
} from '../controllers/users.controller.js';

const router = Router();

router.use(authenticate);

router.get('/me', getMe);
router.patch('/me', updateMe);

router.get('/', allowRoles('ADMIN'), getUsers);
router.patch('/:id', allowRoles('ADMIN'), updateUser);

export default router;

