import axios from 'axios';

const TOKEN_KEY = 'auth_token';

export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

/** Client for the auth service (login/register/me). */
export const authClient = axios.create({
  baseURL: import.meta.env.VITE_API_AUTH_URL ?? 'http://localhost:3001',
});

/** Client for the student service (etudiants/classes CRUD). */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_ETUDIANT_URL ?? 'http://localhost:3000',
});

// Inject the bearer token on every protected request.
for (const client of [authClient, apiClient]) {
  client.interceptors.request.use((config) => {
    const token = tokenStorage.get();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
}

// On 401 from the student service, the session is no longer valid.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      tokenStorage.clear();
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);
