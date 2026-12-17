import React from 'react';
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cleanCityAuth')) || null; } catch { return null; }
  });
  const login = (data) => { localStorage.setItem('cleanCityAuth', JSON.stringify(data)); setAuth(data); };
  const logout = () => { localStorage.removeItem('cleanCityAuth'); setAuth(null); };
  return <AuthContext.Provider value={{ auth, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
