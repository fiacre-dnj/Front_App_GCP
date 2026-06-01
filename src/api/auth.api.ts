import { authClient } from './client';
import type { AuthResponse, AuthUser } from '../types';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload extends LoginPayload {
  nom?: string;
  prenom?: string;
}

export const authApi = {
  login: async (payload: LoginPayload) => {
    const { data } = await authClient.post<AuthResponse>('/auth/login', payload);
    return data;
  },
  register: async (payload: RegisterPayload) => {
    const { data } = await authClient.post<AuthResponse>(
      '/auth/register',
      payload,
    );
    return data;
  },
  me: async () => {
    const { data } = await authClient.get<AuthUser>('/auth/me');
    return data;
  },
};
