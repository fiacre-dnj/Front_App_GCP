import { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { FormField } from '../ui/FormField';
import type { Classe, ClasseInput } from '../../types';
import './Form.css';

interface ClasseFormProps {
  initial: Classe | null;
  onSubmit: (input: ClasseInput) => Promise<void>;
  onCancel: () => void;
}

export function ClasseForm({ initial, onSubmit, onCancel }: ClasseFormProps) {
  const [nomClasse, setNomClasse] = useState(initial?.nomClasse ?? '');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({ nomClasse });
    } catch {
      setError("L'enregistrement a échoué");
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="form__error">{error}</div>}
      <FormField label="Nom de la classe" htmlFor="nomClasse">
        <Input
          id="nomClasse"
          value={nomClasse}
          onChange={(e) => setNomClasse(e.target.value)}
          required
          autoFocus
        />
      </FormField>
      <div className="form__actions">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Annuler
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? 'Enregistrement…' : 'Enregistrer'}
        </Button>
      </div>
    </form>
  );
}
