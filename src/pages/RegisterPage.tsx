import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { FormField } from '../components/ui/FormField';
import './AuthPage.css';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    prenom: '',
    nom: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await register(form);
      navigate('/etudiants');
    } catch {
      setError('Inscription impossible (email déjà utilisé ?)');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={onSubmit}>
        <h1 className="auth-card__title">Créer un compte</h1>
        <p className="auth-card__subtitle">
          Quelques informations pour démarrer
        </p>

        {error && <div className="auth-card__error">{error}</div>}

        <div className="auth-card__row">
          <FormField label="Prénom" htmlFor="prenom">
            <Input id="prenom" value={form.prenom} onChange={update('prenom')} />
          </FormField>
          <FormField label="Nom" htmlFor="nom">
            <Input id="nom" value={form.nom} onChange={update('nom')} />
          </FormField>
        </div>

        <FormField label="Email" htmlFor="email">
          <Input
            id="email"
            type="email"
            value={form.email}
            onChange={update('email')}
            required
          />
        </FormField>

        <FormField label="Mot de passe" htmlFor="password">
          <Input
            id="password"
            type="password"
            value={form.password}
            onChange={update('password')}
            minLength={6}
            required
          />
        </FormField>

        <Button type="submit" disabled={submitting} className="auth-card__submit">
          {submitting ? 'Création…' : 'Créer mon compte'}
        </Button>

        <p className="auth-card__switch">
          Déjà inscrit ? <Link to="/login">Se connecter</Link>
        </p>
      </form>
    </div>
  );
}
