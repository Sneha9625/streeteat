import apiClient from './apiClient';

export const createOrder = async (payload) => {
  const { data } = await apiClient.post('/api/orders', payload);
  return data.order;
};

export const getUserOrders = async () => {
  const { data } = await apiClient.get('/api/orders/mine');
  return data.orders;
};
