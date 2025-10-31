import apiClient from './apiClient';

export const getVendors = async () => {
  const { data } = await apiClient.get('/api/vendors');
  return data.vendors;
};

export const getVendorById = async (vendorId) => {
  const { data } = await apiClient.get(`/api/vendors/${vendorId}`);
  return data.vendor;
};
