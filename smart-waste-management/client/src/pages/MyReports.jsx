import React from 'react';
import { useEffect, useState } from 'react'; import { Link } from 'react-router-dom'; import { api } from '../api.js'; import ReportCard from '../components/ReportCard.jsx';
export default function MyReports() {
  const [reports, setReports] = useState([]); const [error, setError] = useState(''); const [loading, setLoading] = useState(true);
  const load = async () => { try { setReports(await api('/reports')); setError(''); } catch (err) { setError(err.message); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const remove = async id => { if (!window.confirm('Delete this report?')) return; try { await api(`/reports/${id}`, { method: 'DELETE' }); load(); } catch (err) { setError(err.message); } };
  const edit = async (id, form) => { try { await api(`/reports/${id}`, { method: 'PUT', body: JSON.stringify(form) }); await load(); } catch (err) { setError(err.message); throw err; } };
  return <div className="page"><div className="page-heading"><div><div className="eyebrow">YOUR ACTIVITY</div><h1>My reports</h1><p className="muted">Follow the progress of the waste problems you reported.</p></div><Link className="button button-primary" to="/report">+ New report</Link></div>{error && <p className="error">{error}</p>}{loading ? <p>Loading reports...</p> : reports.length ? <div className="report-grid">{reports.map(r => <ReportCard key={r._id} report={r} onDelete={r.status === 'Reported' ? remove : null} onEdit={r.status === 'Reported' ? edit : null} />)}</div> : <div className="empty"><div>♻</div><h2>No reports yet</h2><p className="muted">When you report a waste problem, it will appear here.</p><Link to="/report" className="button button-primary">Report garbage</Link></div>}</div>;
}
