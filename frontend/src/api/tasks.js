import client from "./client.js";

export const fetchTasks = async (eventId) => {
  const { data } = await client.get("/tasks", { params: { eventId } });
  return data.data;
};

export const fetchTask = async (id) => {
  const { data } = await client.get(`/tasks/${id}`);
  return data.data;
};

export const createTask = async (payload) => {
  const { data } = await client.post("/tasks", payload);
  return data.data;
};

export const updateTask = async (id, payload) => {
  const { data } = await client.patch(`/tasks/${id}`, payload);
  return data.data;
};

export const deleteTask = async (id) => {
  const { data } = await client.delete(`/tasks/${id}`);
  return data.data;
};
