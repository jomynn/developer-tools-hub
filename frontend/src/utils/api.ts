import axios from 'axios';
import { ApiResponse } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3300/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const formatJson = async (
  json: string,
  action: 'format' | 'minify' | 'validate'
): Promise<ApiResponse> => {
  const response = await api.post('/format-json', { json, action });
  return response.data;
};

export const formatSql = async (sql: string): Promise<ApiResponse> => {
  const response = await api.post('/format-sql', { sql });
  return response.data;
};

export const visualizeApi = async (
  data: string,
  format: 'json' | 'xml'
): Promise<ApiResponse> => {
  const response = await api.post('/visualize-api', { data, format });
  return response.data;
};

export const encodeBase64 = async (text: string): Promise<ApiResponse> => {
  const response = await api.post('/base64', { text, action: 'encode' });
  return response.data;
};

export const decodeBase64 = async (text: string): Promise<ApiResponse> => {
  const response = await api.post('/base64', { text, action: 'decode' });
  return response.data;
};
