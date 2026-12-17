import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' }); const [error, setError] = useState(''); const [busy, setBusy] = useState(false); const { login } = useAuth(); const navigate = useNavigate();
  const submit = async (e) => { e.preventDefault(); setError(''); setBusy(true); try { const data = await api('/auth/login', { method: 'POST', body: JSON.stringify(form) }); login(data); navigate(data.user.role === 'admin' ? '/admin' : '/my-reports'); } catch (err) { setError(err.message); } finally { setBusy(false); } };
  return <section className="auth-wrap"><div className="auth-panel"><div className="eyebrow">WELCOME TO CLEANCITY</div><h1>Sign in to make a difference.</h1><p className="muted">Track local waste reports and help keep your neighbourhood clean.</p><form onSubmit={submit}><label>Email address<input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" /></label><label>Password<input type="password" required minLength="6" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Enter your password" /></label>{error && <p className="error">{error}</p>}<button className="button button-primary full" disabled={busy}>{busy ? 'Signing in...' : 'Login'}</button></form><p className="auth-bottom">New to CleanCity? <Link to="/register">Create an account</Link></p></div><div className="auth-art"><div className="art-icon">♻</div><h2>Small actions.<br/>Cleaner communities.</h2><p>Report waste in your area and follow every step until it is collected.</p></div></section>;
}
