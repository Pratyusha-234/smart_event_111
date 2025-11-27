import client from './client.js';

export const fetchEvents = async (params) => {
  const { data } = await client.get('/events', { params });
  return data.data;
};

export const createEvent = async (payload) => {
  const { data } = await client.post('/events', payload);
  return data.data;
};

export const fetchEvent = async (id) => {
  const { data } = await client.get(`/events/${id}`);
  return data.data;
};

