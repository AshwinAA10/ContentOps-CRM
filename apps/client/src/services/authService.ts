import api from './api';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: 'ADMIN' | 'CREATOR' | 'EDITOR';
  };
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'ADMIN' | 'CREATOR' | 'EDITOR';
  agencyId?: string;
}

export const authService = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 800));

    // Basic Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(credentials.email)) {
      throw new Error('Invalid email format');
    }
    if (credentials.password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }
    
    // Accept validly formatted credentials for prototype purposes
    return {
      access_token: 'mock-jwt-token-12345',
      user: {
        id: 'user-1',
        email: credentials.email,
        firstName: 'Demo',
        lastName: 'User',
        role: 'ADMIN',
      }
    };
  },
  register: async (userData: RegisterData): Promise<any> => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userData.email)) {
      throw new Error('Invalid email format');
    }
    if (userData.password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    return { success: true };
  },
};