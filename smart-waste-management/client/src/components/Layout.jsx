import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
export default function Layout({ children }) {
  const { auth, logout } = useAuth(); const navigate = useNavigate();
  const signOut = () => { logout(); navigate('/login'); };
  return <><header className="topbar"><Link className="brand" to="/">♻ CleanCity</Link><nav>{auth ? <>{auth.user.role === 'admin' ? <NavLink to="/admin">Admin Dashboard</NavLink> : <><NavLink to="/report">Report Garbage</NavLink><NavLink to="/my-reports">My Reports</NavLink></>}<button className="nav-button" onClick={signOut}>Logout</button></> : <><NavLink to="/login">Login</NavLink><NavLink to="/register" className="nav-cta">Create account</NavLink></>}</nav></header><main className="container">{children}</main><footer>CleanCity · A cleaner neighbourhood starts with a report.</footer></>;
}
