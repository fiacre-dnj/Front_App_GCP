import { apiClient } from './client';
import type { Classe, ClasseInput } from '../types';

export const classesApi = {
  list: async () => {
    const { data } = await apiClient.get<Classe[]>('/classes');
    return data;
  },
  create: async (payload: ClasseInput) => {
    const { data } = await apiClient.post<Classe>('/classes', payload);
    return data;
  },
  update: async (id: string, payload: ClasseInput) => {
    const { data } = await apiClient.patch<Classe>(`/classes/${id}`, payload);
    return data;
  },
  remove: async (id: string) => {
    await apiClient.delete(`/classes/${id}`);
  },
};
