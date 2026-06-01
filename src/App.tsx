import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthProvider';
import { ProtectedRoute } from './components/ProtectedRoute';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { EtudiantsPage } from './pages/EtudiantsPage';
import { ClassesPage } from './pages/ClassesPage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/etudiants" element={<EtudiantsPage />} />
              <Route path="/classes" element={<ClassesPage />} />
            </Route>
          </Route>

          <Route path="/" element={<Navigate to="/etudiants" replace />} />
          <Route path="*" element={<Navigate to="/etudiants" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
