import {
  listBudgets,
  createBudget,
  updateBudget,
  deleteBudget,
} from "../services/budget.service.js";
import { createExpense } from "../services/expense.service.js";
import { success } from "../utils/response.js";

export const getBudgets = async (req, res, next) => {
  try {
    const budgets = await listBudgets(req.query.eventId);
    return success(res, budgets);
  } catch (error) {
    return next(error);
  }
};

export const postBudget = async (req, res, next) => {
  try {
    const budget = await createBudget(req.body);
    return success(res, budget, "Budget created", 201);
  } catch (error) {
    return next(error);
  }
};

export const patchBudget = async (req, res, next) => {
  try {
    const budget = await updateBudget(req.params.id, req.body);
    return success(res, budget, "Budget updated");
  } catch (error) {
    return next(error);
  }
};

export const removeBudget = async (req, res, next) => {
  try {
    await deleteBudget(req.params.id);
    return success(res, {}, "Budget removed", 204);
  } catch (error) {
    return next(error);
  }
};

export const postExpense = async (req, res, next) => {
  try {
    const expense = await createExpense({
      ...req.body,
      budgetId: req.params.id,
    });
    return success(res, expense, "Expense added", 201);
  } catch (error) {
    return next(error);
  }
};
