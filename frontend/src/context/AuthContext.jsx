import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('campuscare_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [initializing, setInitializing] = useState(() => Boolean(localStorage.getItem('campuscare_token')));

  useEffect(() => {
    const token = localStorage.getItem('campuscare_token');
    if (!token) {
      return;
    }

    let cancelled = false;
    api
      .get('/auth/me')
      .then((res) => {
        if (!cancelled && res.data?.user) {
          setUser(res.data.user);
          localStorage.setItem('campuscare_user', JSON.stringify(res.data.user));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setUser(null);
          localStorage.removeItem('campuscare_user');
          localStorage.removeItem('campuscare_token');
        }
      })
      .finally(() => {
        if (!cancelled) setInitializing(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const saveAuth = (userData, token) => {
    setUser(userData);
    localStorage.setItem('campuscare_user', JSON.stringify(userData));
    localStorage.setItem('campuscare_token', token);
  };

  const login = async (email, password, role) => {
    const res = await api.post('/auth/login', { email, password, role });
    saveAuth(res.data.user, res.data.token);
    return res.data.user;
  };

  const register = async (payload) => {
    const res = await api.post('/auth/register', payload);
    saveAuth(res.data.user, res.data.token);
    return res.data.user;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('campuscare_user');
    localStorage.removeItem('campuscare_token');
  };

  return (
    <AuthContext.Provider value={{ user, initializing, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
