import apiClient from './apiClient';

export const getDiscountStatus = async () => {
  const { data } = await apiClient.get('/api/discounts/status');
  return data.freeFirstOrder;
};

export const updateDiscountStatus = async (freeFirstOrder) => {
  const { data } = await apiClient.post('/api/discounts/status', { freeFirstOrder });
  return data.freeFirstOrder;
};
