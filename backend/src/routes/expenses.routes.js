import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import { allowRoles } from '../middlewares/role.middleware.js';
import {
  getExpenses,
  getExpense,
  postExpense,
  patchExpense,
  removeExpense,
} from '../controllers/expenses.controller.js';

const router = Router();

router.use(authenticate);

router
  .route('/')
  .get(getExpenses)
  .post(allowRoles('ADMIN', 'ORGANIZER'), postExpense);

router
  .route('/:id')
  .get(getExpense)
  .patch(allowRoles('ADMIN', 'ORGANIZER'), patchExpense)
  .delete(allowRoles('ADMIN', 'ORGANIZER'), removeExpense);

export default router;

