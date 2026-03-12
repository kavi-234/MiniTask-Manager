import apiClient from './api';

export interface User {
  id: number;
  username: string;
  role: 'USER' | 'ADMIN';
}

export interface RegisterData {
  username: string;
  password: string;
  role?: 'USER' | 'ADMIN';
}

export interface LoginData {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
}

export const authService = {
  register: async (data: RegisterData) => {
    const response = await apiClient.post('/api/auth/register', data);
    return response.data;
  },

  login: async (data: LoginData): Promise<AuthResponse> => {
    const response = await apiClient.post('/api/auth/login', data);
    const { token } = response.data;
    localStorage.setItem('jwt_token', token);
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user');
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('jwt_token');
  },
};
