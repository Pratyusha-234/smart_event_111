import client from "./client.js";

export const fetchGuests = async (eventId) => {
  const { data } = await client.get("/guests", { params: { eventId } });
  return data.data;
};

export const fetchGuest = async (id) => {
  const { data } = await client.get(`/guests/${id}`);
  return data.data;
};

export const createGuest = async (payload) => {
  const { data } = await client.post("/guests", payload);
  return data.data;
};

export const updateGuest = async (id, payload) => {
  const { data } = await client.patch(`/guests/${id}`, payload);
  return data.data;
};

export const deleteGuest = async (id) => {
  const { data } = await client.delete(`/guests/${id}`);
  return data.data;
};
