import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authService } from '../services/authService.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [notification, setNotification] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem('sps-token');
    const savedUser = localStorage.getItem('sps-user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await authService.login(email, password);
    setToken(response.token);
    setUser(response.user);
    localStorage.setItem('sps-token', response.token);
    localStorage.setItem('sps-user', JSON.stringify(response.user));
    setNotification('Login successful. Welcome back!');
  };

  const signup = async (name, email, password) => {
    const response = await authService.signup(name, email, password);
    setToken(response.token);
    setUser(response.user);
    localStorage.setItem('sps-token', response.token);
    localStorage.setItem('sps-user', JSON.stringify(response.user));
    setNotification('Account created successfully. Your profile is ready.');
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('sps-token');
    localStorage.removeItem('sps-user');
    setNotification('Logged out successfully.');
  };

  const clearNotification = useCallback(() => {
    setNotification('');
  }, []);

  const value = useMemo(
    () => ({ user, token, loading, login, signup, logout, notification, clearNotification }),
    [user, token, loading, clearNotification, notification]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  return useContext(AuthContext);
}
