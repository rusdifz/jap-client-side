import axios, { AxiosRequestConfig } from 'axios';
import { ResponseAPI } from '@/libs/interfaces/http.interface';

const API_KEY = process.env.NEXT_PUBLIC_API_KEY;
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const httpClient = axios.create({
  timeout: 8000,
  validateStatus(status) {
    return status >= 200 && status < 500;
  },
});

export async function Get<T>(
  path: string,
  query?: Record<string, any>,
): Promise<ResponseAPI<T>> {
  if (!BASE_URL) {
    throw new Error('NEXT_PUBLIC_BASE_URL is not configured');
  }

  const config: AxiosRequestConfig = {
    url: path,
    baseURL: BASE_URL,
    method: 'GET',
    headers: {
      ...(API_KEY ? { 'api-key': API_KEY } : {}),
    },
    ...(query ? { params: query } : {}),
  };

  try {
    const response = await httpClient.request<ResponseAPI<T>>(config);
    return response.data;
  } catch (error: any) {
    console.error('error axios req', error?.message || error);
    throw new Error(error?.message || 'Failed Request');
  }
}
