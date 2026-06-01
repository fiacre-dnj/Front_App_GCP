import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../ui/Button';
import './DashboardLayout.css';

export function DashboardLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard">
      <aside className="dashboard__sidebar">
        <div className="dashboard__brand">🎓 Gestion Étudiant</div>
        <nav className="dashboard__nav">
          <NavLink to="/etudiants">Étudiants</NavLink>
          <NavLink to="/classes">Classes</NavLink>
        </nav>
      </aside>
      <div className="dashboard__main">
        <header className="dashboard__header">
          <span className="dashboard__user">
            {user?.email}
          </span>
          <Button variant="secondary" onClick={logout}>
            Déconnexion
          </Button>
        </header>
        <main className="dashboard__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
