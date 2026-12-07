const API_KEY = process.env.NEXT_PUBLIC_API_KEY;
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

export const baseApi = (url: string) => {
  if (!BASE_URL || !API_KEY) {
    throw new Error('NEXT_PUBLIC_BASE_URL and NEXT_PUBLIC_API_KEY are required');
  }

  return {
    url: `${BASE_URL}${url}`,
    headers: {
      'api-key': API_KEY,
      'Content-Type': 'application/json',
    },
  };
};
