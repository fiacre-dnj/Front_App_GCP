import { useCallback, useEffect, useState } from 'react';
import { etudiantsApi } from '../api/etudiants.api';
import type { Etudiant, EtudiantInput } from '../types';

export function useEtudiants() {
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(
    () =>
      etudiantsApi
        .list()
        .then((data) => {
          setEtudiants(data);
          setError(null);
        })
        .catch(() => setError('Impossible de charger les étudiants'))
        .finally(() => setLoading(false)),
    [],
  );

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const create = async (payload: EtudiantInput) => {
    await etudiantsApi.create(payload);
    await refresh();
  };

  const update = async (id: string, payload: EtudiantInput) => {
    await etudiantsApi.update(id, payload);
    await refresh();
  };

  const remove = async (id: string) => {
    await etudiantsApi.remove(id);
    await refresh();
  };

  return { etudiants, loading, error, refresh, create, update, remove };
}
