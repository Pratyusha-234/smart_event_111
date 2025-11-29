import {
  listExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
  getEventExpenses,
} from '../services/expense.service.js';
import { success } from '../utils/response.js';

/**
 * Get all expenses for a budget
 * GET /api/expenses?budgetId=X
 */
export const getExpenses = async (req, res, next) => {
  try {
    const { budgetId, eventId } = req.query;
    
    if (eventId) {
      const expenses = await getEventExpenses(eventId);
      return success(res, expenses);
    }
    
    if (!budgetId) {
      const error = new Error('budgetId or eventId query parameter is required');
      error.status = 400;
      throw error;
    }
    
    const expenses = await listExpenses(budgetId);
    return success(res, expenses);
  } catch (error) {
    return next(error);
  }
};

/**
 * Get expense by ID
 * GET /api/expenses/:id
 */
export const getExpense = async (req, res, next) => {
  try {
    const expense = await getExpenseById(req.params.id);
    if (!expense) {
      const error = new Error('Expense not found');
      error.status = 404;
      throw error;
    }
    return success(res, expense);
  } catch (error) {
    return next(error);
  }
};

/**
 * Create expense
 * POST /api/expenses
 */
export const postExpense = async (req, res, next) => {
  try {
    const expense = await createExpense(req.body);
    return success(res, expense, 'Expense created', 201);
  } catch (error) {
    return next(error);
  }
};

/**
 * Update expense
 * PATCH /api/expenses/:id
 */
export const patchExpense = async (req, res, next) => {
  try {
    const updated = await updateExpense(req.params.id, req.body);
    return success(res, updated, 'Expense updated');
  } catch (error) {
    return next(error);
  }
};

/**
 * Delete expense
 * DELETE /api/expenses/:id
 */
export const removeExpense = async (req, res, next) => {
  try {
    await deleteExpense(req.params.id);
    return success(res, {}, 'Expense deleted', 204);
  } catch (error) {
    return next(error);
  }
};

