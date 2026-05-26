import React, { useState } from 'react';
import { authFetch } from './api';

export default function RegistrationStatus() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null);
  const [error, setError] = useState(null);

  async function check() {
    setError(null);
    setStatus(null);
    try {
      const res = await authFetch(`/auth/status/${encodeURIComponent(email)}`, { method: 'GET' });
      if (res.status === 404) return setStatus({ found: false });
      const data = await res.json();
      setStatus({ found: true, active: data.active, email: data.email });
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="card p-3" style={{ maxWidth: 520 }}>
      <h2>Registration Status</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="mb-3">
        <label className="form-label">Email</label>
        <input className="form-control" value={email} onChange={e => setEmail(e.target.value)} />
      </div>
      <div>
        <button className="btn btn-secondary" onClick={check}>Check</button>
      </div>
      {status && (
        <div className="mt-3">
          {status.found ? (
            <div className="alert alert-info">{status.email} — {status.active ? 'Active' : 'Not active'}</div>
          ) : (
            <div className="alert alert-warning">Not registered</div>
          )}
        </div>
      )}
    </div>
  );
}
