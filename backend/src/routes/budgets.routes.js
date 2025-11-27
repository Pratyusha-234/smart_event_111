import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import { allowRoles } from '../middlewares/role.middleware.js';
import {
  getBudgets,
  postBudget,
  patchBudget,
  removeBudget,
  postExpense,
} from '../controllers/budgets.controller.js';

const router = Router();

router.use(authenticate);

router
  .route('/')
  .get(getBudgets)
  .post(allowRoles('ADMIN', 'ORGANIZER'), postBudget);

router
  .route('/:id')
  .patch(allowRoles('ADMIN', 'ORGANIZER'), patchBudget)
  .delete(allowRoles('ADMIN', 'ORGANIZER'), removeBudget);

router
  .route('/:id/expenses')
  .post(allowRoles('ADMIN', 'ORGANIZER'), postExpense);

export default router;

