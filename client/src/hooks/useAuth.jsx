import { useState, useEffect, useCallback, createContext, useContext } from 'react';
import { api } from '../lib/api';

const TOKEN_KEY = 'travistan_token';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  }, [token]);

  useEffect(() => {
    const onUnauthorized = () => setToken(null);
    window.addEventListener('travistan:unauthorized', onUnauthorized);
    return () => window.removeEventListener('travistan:unauthorized', onUnauthorized);
  }, []);

  const login = useCallback(async (email, password) => {
    setLoading(true);
    try {
      const { token: newToken } = await api.login(email, password);
      setToken(newToken);
      return newToken;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => setToken(null), []);

  return (
    <AuthContext.Provider
      value={{ token, isAuthenticated: Boolean(token), isAdmin: Boolean(token), loading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
