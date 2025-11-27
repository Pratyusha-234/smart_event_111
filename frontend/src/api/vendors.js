import client from './client.js';

export const fetchVendors = async () => {
  const { data } = await client.get('/vendors');
  return data.data;
};

export const createVendor = async (payload) => {
  const { data } = await client.post('/vendors', payload);
  return data.data;
};

