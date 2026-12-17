import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx'; import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx'; import Register from './pages/Register.jsx'; import ReportGarbage from './pages/ReportGarbage.jsx'; import MyReports from './pages/MyReports.jsx'; import AdminDashboard from './pages/AdminDashboard.jsx';
import { useAuth } from './context/AuthContext.jsx';
function HomeRedirect() { const { auth } = useAuth(); return <Navigate to={!auth ? '/login' : auth.user.role === 'admin' ? '/admin' : '/my-reports'} replace />; }
export default function App() { return <Layout><Routes><Route path="/" element={<HomeRedirect />} /><Route path="/login" element={<Login />} /><Route path="/register" element={<Register />} /><Route path="/report" element={<ProtectedRoute role="user"><ReportGarbage /></ProtectedRoute>} /><Route path="/my-reports" element={<ProtectedRoute role="user"><MyReports /></ProtectedRoute>} /><Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} /><Route path="*" element={<HomeRedirect />} /></Routes></Layout>; }
