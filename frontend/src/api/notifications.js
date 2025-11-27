import client from './client.js';

export const getNotifications = async () => {
  const { data } = await client.get('/notifications');
  return data.data;
};

export const markRead = async (id) => {
  const { data } = await client.patch(`/notifications/${id}/read`);
  return data.data;
};

