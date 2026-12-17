import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
export default function ProtectedRoute({ children, role }) {
  const { auth } = useAuth();
  if (!auth?.token) return <Navigate to="/login" replace />;
  if (role && auth.user.role !== role) return <Navigate to={auth.user.role === 'admin' ? '/admin' : '/my-reports'} replace />;
  return children;
}
