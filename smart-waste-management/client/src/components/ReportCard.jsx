import React, { useState } from 'react';

export default function ReportCard({ report, admin = false, onDelete, onStatus, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    area: report.area,
    landmark: report.landmark,
    wasteType: report.wasteType,
    description: report.description
  });
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const save = async (event) => {
    event.preventDefault();
    setSaving(true);
    setSaveError('');
    try {
      await onEdit(report._id, form);
      setEditing(false);
    } catch (error) {
      setSaveError(error.message || 'Could not save changes.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <article className="report-card">
      <div className="report-head">
        <span className={`status status-${report.status.toLowerCase().replace(' ', '-')}`}>{report.status}</span>
        <span className="muted">{new Date(report.reportedAt || report.createdAt).toLocaleDateString()}</span>
      </div>
      {editing ? (
        <form className="edit-report-form" onSubmit={save}>
          <label>Area / Street<input required value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} /></label>
          <label>Landmark<input required value={form.landmark} onChange={e => setForm({ ...form, landmark: e.target.value })} /></label>
          <label>Waste type<select value={form.wasteType} onChange={e => setForm({ ...form, wasteType: e.target.value })}><option>Household</option><option>Plastic</option><option>Construction</option><option>Other</option></select></label>
          <label>Description<textarea required minLength="10" rows="3" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></label>
          {saveError && <p className="error">{saveError}</p>}
          <div className="card-actions"><button type="button" className="button button-small" onClick={() => setEditing(false)}>Cancel</button><button className="button button-primary button-small" disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button></div>
        </form>
      ) : (
        <>
          <h3>{report.area}</h3>
          <p className="muted">Near {report.landmark} · {report.wasteType}</p>
          <p>{report.description}</p>
          {admin && <p className="muted">Reported by: {report.reportedBy?.name || 'User'} ({report.reportedBy?.email || '—'})</p>}
          <div className="card-actions">
            {admin && <select aria-label="Update status" value={report.status} onChange={e => onStatus(report._id, e.target.value)}><option>Reported</option><option>In Progress</option><option>Collected</option></select>}
            {!admin && report.status === 'Reported' && onEdit && <button className="button button-small" onClick={() => setEditing(true)}>Edit</button>}
            {onDelete && <button className="button button-danger button-small" onClick={() => onDelete(report._id)}>Delete</button>}
          </div>
        </>
      )}
    </article>
  );
}
