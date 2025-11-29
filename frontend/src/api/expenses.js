import client from "./client.js";

export const fetchExpenses = async (params) => {
  const { data } = await client.get("/expenses", { params });
  return data.data;
};

export const fetchExpense = async (id) => {
  const { data } = await client.get(`/expenses/${id}`);
  return data.data;
};

export const createExpense = async (payload) => {
  const { data } = await client.post("/expenses", payload);
  return data.data;
};

export const updateExpense = async (id, payload) => {
  const { data } = await client.patch(`/expenses/${id}`, payload);
  return data.data;
};

export const deleteExpense = async (id) => {
  const { data } = await client.delete(`/expenses/${id}`);
  return data.data;
};
