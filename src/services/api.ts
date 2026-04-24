import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export const processBfhl = async (data: string[]) => {
  const response = await axios.post(`${API_BASE_URL}/bfhl`, { data });
  return response.data;
};
