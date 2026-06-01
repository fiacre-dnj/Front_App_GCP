import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { AuthContext } from './auth-context';
import type { AuthContextValue } from './auth-context';
import { authApi } from '../api/auth.api';
import type { LoginPayload, RegisterPayload } from '../api/auth.api';
import { tokenStorage } from '../api/client';
import type { AuthUser } from '../types';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  // Only "loading" if there is a token to validate against /auth/me.
  const [loading, setLoading] = useState(() => Boolean(tokenStorage.get()));

  // Restore the session from a persisted token on first load.
  useEffect(() => {
    if (!tokenStorage.get()) return;
    authApi
      .me()
      .then(setUser)
      .catch(() => tokenStorage.clear())
      .finally(() => setLoading(false));
  }, []);

  const login = async (payload: LoginPayload) => {
    const { accessToken, user } = await authApi.login(payload);
    tokenStorage.set(accessToken);
    setUser(user);
  };

  const register = async (payload: RegisterPayload) => {
    const { accessToken, user } = await authApi.register(payload);
    tokenStorage.set(accessToken);
    setUser(user);
  };

  const logout = () => {
    tokenStorage.clear();
    setUser(null);
  };

  const value: AuthContextValue = {
    user,
    isAuthenticated: Boolean(user),
    loading,
    login,
    register,
    logout,
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}
