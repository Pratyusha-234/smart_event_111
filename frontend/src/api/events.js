import client from "./client.js";

export const fetchEvents = async (params) => {
  const { data } = await client.get("/events", { params });
  return data.data;
};

export const fetchEvent = async (id) => {
  const { data } = await client.get(`/events/${id}`);
  return data.data;
};

export const createEvent = async (payload) => {
  const { data } = await client.post("/events", payload);
  return data.data;
};

export const updateEvent = async (id, payload) => {
  const { data } = await client.patch(`/events/${id}`, payload);
  return data.data;
};

export const deleteEvent = async (id) => {
  const { data } = await client.delete(`/events/${id}`);
  return data.data;
};

// Event Vendors
export const getEventVendors = async (eventId) => {
  const { data } = await client.get(`/events/${eventId}/vendors`);
  return data.data;
};

export const assignVendorToEvent = async (eventId, payload) => {
  const { data } = await client.post(`/events/${eventId}/vendors`, payload);
  return data.data;
};

export const updateEventVendor = async (eventId, id, payload) => {
  const { data } = await client.patch(
    `/events/${eventId}/vendors/${id}`,
    payload
  );
  return data.data;
};

export const removeVendorFromEvent = async (eventId, id) => {
  const { data } = await client.delete(`/events/${eventId}/vendors/${id}`);
  return data.data;
};
