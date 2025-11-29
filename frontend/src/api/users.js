import client from "./client.js";

export const fetchUsers = async () => {
  const { data } = await client.get("/users");
  return data.data;
};

export const fetchUser = async (id) => {
  const { data } = await client.get(`/users/${id}`);
  return data.data;
};

export const getProfile = async () => {
  const { data } = await client.get("/users/me");
  return data.data;
};

export const updateProfile = async (payload) => {
  const { data } = await client.patch("/users/me", payload);
  return data.data;
};

export const updateUser = async (id, payload) => {
  const { data } = await client.patch(`/users/${id}`, payload);
  return data.data;
};
