import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [email, setEmail] = useState(null);

  useEffect(() => {
    const t = localStorage.getItem('learn_app_token');
    const e = localStorage.getItem('learn_app_email');
    if (t) setToken(t);
    if (e) setEmail(e);
  }, []);

  function signIn(newToken, userEmail) {
    setToken(newToken);
    setEmail(userEmail || null);
    if (newToken) localStorage.setItem('learn_app_token', newToken);
    if (userEmail) localStorage.setItem('learn_app_email', userEmail);
  }

  function signOut() {
    setToken(null);
    setEmail(null);
    localStorage.removeItem('learn_app_token');
    localStorage.removeItem('learn_app_email');
  }

  const value = {
    token,
    email,
    signIn,
    signOut,
    isAuthenticated: Boolean(token),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
