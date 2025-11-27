import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getProfile, loginRequest, logoutRequest } from '../api/auth.js';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(!!token);

  useEffect(() => {
    const bootstrap = async () => {
      if (!token) return;
      try {
        const profile = await getProfile(token);
        setUser(profile);
      } catch (error) {
        setToken(null);
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };
    bootstrap();
  }, [token]);

  const login = async (credentials) => {
    const response = await loginRequest(credentials);
    setUser(response.user);
    setToken(response.token);
    localStorage.setItem('token', response.token);
  };

  const logout = () => {
    logoutRequest();
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  };

  const value = useMemo(
    () => ({ user, token, loading, login, logout, isAuthenticated: !!user }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

