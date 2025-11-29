import client from "./client.js";

export const fetchVendors = async () => {
  const { data } = await client.get("/vendors");
  return data.data;
};

export const fetchVendor = async (id) => {
  const { data } = await client.get(`/vendors/${id}`);
  return data.data;
};

export const createVendor = async (payload) => {
  const { data } = await client.post("/vendors", payload);
  return data.data;
};

export const updateVendor = async (id, payload) => {
  const { data } = await client.patch(`/vendors/${id}`, payload);
  return data.data;
};

export const deleteVendor = async (id) => {
  const { data } = await client.delete(`/vendors/${id}`);
  return data.data;
};

// Get events for a vendor
export const getVendorEvents = async (vendorId) => {
  const { data } = await client.get(`/vendors/${vendorId}/events`);
  return data.data;
};
