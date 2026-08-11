import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const fetchMessages = async () => {
  const response = await axios.get(`${API_BASE}/messages`);
  return response.data;
};

export const postMessage = async (payload) => {
  const response = await axios.post(`${API_BASE}/messages`, payload);
  return response.data;
};
