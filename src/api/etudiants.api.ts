import { apiClient } from './client';
import type { Etudiant, EtudiantInput } from '../types';

export const etudiantsApi = {
  list: async () => {
    const { data } = await apiClient.get<Etudiant[]>('/etudiants');
    return data;
  },
  create: async (payload: EtudiantInput) => {
    const { data } = await apiClient.post<Etudiant>('/etudiants', payload);
    return data;
  },
  update: async (id: string, payload: EtudiantInput) => {
    const { data } = await apiClient.patch<Etudiant>(
      `/etudiants/${id}`,
      payload,
    );
    return data;
  },
  remove: async (id: string) => {
    await apiClient.delete(`/etudiants/${id}`);
  },
};
