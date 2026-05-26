import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PublicRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null; // don't decide until hydration complete
  if (isAuthenticated) return <Navigate to="/courses" replace />;
  return children;
}
