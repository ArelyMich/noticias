import { type FormEvent, useEffect, useState } from 'react';
import { API_BASE_URL, TOKEN_KEY, USER_KEY } from '@/lib/constants';

export type AuthMode = 'login' | 'register';

export function useAuth() {
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Recupera la sesión guardada al montar la app
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const storedToken = window.localStorage.getItem(TOKEN_KEY);
    const storedUser = window.localStorage.getItem(USER_KEY);

    if (storedToken) {
      setToken(storedToken);
      setUserEmail(storedUser || '');
    }
  }, []);

  async function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = authMode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok || !data?.success) {
        throw new Error(data?.message || 'No se pudo completar la solicitud');
      }

      if (authMode === 'login') {
        const authToken = data?.data?.token;
        const authUser = data?.data?.user?.email || email;

        if (!authToken) {
          throw new Error('No se recibió un token válido');
        }

        window.localStorage.setItem(TOKEN_KEY, authToken);
        window.localStorage.setItem(USER_KEY, authUser);
        setToken(authToken);
        setUserEmail(authUser);
        setMessage('Sesión iniciada correctamente');
      } else {
        setAuthMode('login');
        setMessage('Cuenta creada. Ahora puedes iniciar sesión.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error en la autenticación');
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(USER_KEY);
    setToken(null);
    setUserEmail('');
    setMessage('Sesión cerrada');
  }

  async function deleteAccount(): Promise<boolean> {
    if (!token) return false;

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/delete-account`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data?.success) {
        throw new Error(data?.message || 'No se pudo eliminar la cuenta');
      }

      window.localStorage.removeItem(TOKEN_KEY);
      window.localStorage.removeItem(USER_KEY);
      setToken(null);
      setUserEmail('');
      setMessage('Cuenta eliminada correctamente');
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo eliminar la cuenta');
      return false;
    }
  }

  return {
    authMode,
    setAuthMode,
    email,
    setEmail,
    password,
    setPassword,
    token,
    userEmail,
    loading,
    error,
    message,
    handleAuth,
    logout,
    deleteAccount,
  };
}
