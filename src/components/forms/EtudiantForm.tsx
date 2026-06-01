import { useState } from 'react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { FormField } from '../ui/FormField';
import type { Classe, Etudiant, EtudiantInput } from '../../types';
import './Form.css';

interface EtudiantFormProps {
  initial: Etudiant | null;
  classes: Classe[];
  onSubmit: (input: EtudiantInput) => Promise<void>;
  onCancel: () => void;
}

export function EtudiantForm({
  initial,
  classes,
  onSubmit,
  onCancel,
}: EtudiantFormProps) {
  const [nom, setNom] = useState(initial?.nom ?? '');
  const [prenom, setPrenom] = useState(initial?.prenom ?? '');
  const [age, setAge] = useState(initial?.age?.toString() ?? '');
  const [classeid, setClasseid] = useState(initial?.classeid?._id ?? '');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({ nom, prenom, age: Number(age), classeid });
    } catch {
      setError("L'enregistrement a échoué");
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="form__error">{error}</div>}
      <div className="form__row">
        <FormField label="Prénom" htmlFor="prenom">
          <Input
            id="prenom"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
            required
            autoFocus
          />
        </FormField>
        <FormField label="Nom" htmlFor="nom">
          <Input
            id="nom"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            required
          />
        </FormField>
      </div>

      <FormField label="Âge" htmlFor="age">
        <Input
          id="age"
          type="number"
          min={1}
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
      </FormField>

      <FormField label="Classe" htmlFor="classeid">
        <Select
          id="classeid"
          value={classeid}
          onChange={(e) => setClasseid(e.target.value)}
          required
        >
          <option value="" disabled>
            Sélectionner une classe
          </option>
          {classes.map((classe) => (
            <option key={classe._id} value={classe._id}>
              {classe.nomClasse}
            </option>
          ))}
        </Select>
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
