import axios from 'axios';

const api = axios.create({
  baseURL: '/api', // This will use the Vite proxy we configured
});

export const authService = {
  login: async (credentials: { email: string; password: string; role: string }) => {
    try {
      const response = await api.post('/auth/login', credentials);
      return response.data;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },
  
  register: async (userData: {
    name: string;
    phone: string;
    email: string;
    password: string;
    role: string;
  }) => {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  },
};

export default api;