import client from './client.js';

export const fetchGuests = async (eventId) => {
  const { data } = await client.get('/guests', { params: { eventId } });
  return data.data;
};

export const createGuest = async (payload) => {
  const { data } = await client.post('/guests', payload);
  return data.data;
};

