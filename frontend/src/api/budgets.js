import client from './client.js';

export const fetchBudgets = async (eventId) => {
  const { data } = await client.get('/budgets', { params: { eventId } });
  return data.data;
};

export const createBudget = async (payload) => {
  const { data } = await client.post('/budgets', payload);
  return data.data;
};

export const createExpense = async (budgetId, payload) => {
  const { data } = await client.post(`/budgets/${budgetId}/expenses`, payload);
  return data.data;
};

