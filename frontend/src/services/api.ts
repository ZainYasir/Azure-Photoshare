import axios from 'axios';
import { ImageData } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const uploadImage = async (formData: FormData): Promise<ImageData> => {
  const response = await api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const getAllImages = async (): Promise<ImageData[]> => {
  const response = await api.get('/images');
  return response.data;
};

export default api;
