import client from "./client.js";

export const loginRequest = async (credentials) => {
  const { data } = await client.post("/auth/login", credentials);
  return data.data;
};

export const registerRequest = async (payload) => {
  const { data } = await client.post("/auth/register", payload);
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

export const logoutRequest = () => client.post("/auth/logout");
