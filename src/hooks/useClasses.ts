import { useCallback, useEffect, useState } from 'react';
import { classesApi } from '../api/classes.api';
import type { Classe, ClasseInput } from '../types';

export function useClasses() {
  const [classes, setClasses] = useState<Classe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(
    () =>
      classesApi
        .list()
        .then((data) => {
          setClasses(data);
          setError(null);
        })
        .catch(() => setError('Impossible de charger les classes'))
        .finally(() => setLoading(false)),
    [],
  );

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const create = async (payload: ClasseInput) => {
    await classesApi.create(payload);
    await refresh();
  };

  const update = async (id: string, payload: ClasseInput) => {
    await classesApi.update(id, payload);
    await refresh();
  };

  const remove = async (id: string) => {
    await classesApi.remove(id);
    await refresh();
  };

  return { classes, loading, error, refresh, create, update, remove };
}
