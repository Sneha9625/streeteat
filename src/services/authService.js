import apiClient, { AUTH_TOKEN_STORAGE_KEY } from './apiClient';

export const login = async (credentials) => {
  const { data } = await apiClient.post('/api/users/login', credentials);
  persistSession(data);
  return data;
};

export const signup = async (payload) => {
  const { data } = await apiClient.post('/api/users/signup', payload);
  persistSession(data);
  return data;
};

export const fetchUserProfile = async () => {
  const { data } = await apiClient.get('/api/users/me');
  return data.user;
};

export const logout = () => {
  localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
};

const persistSession = (data) => {
  if (data?.token) {
    localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, data.token);
  }
};
