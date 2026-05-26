import React, { useEffect, useState } from 'react';
import { authFetch } from './api';

export default function MyEnrollments() {
  const [list, setList] = useState([]);
  const [error, setError] = useState(null);

  async function load() {
    setError(null);
    try {
      const res = await authFetch('/enrolled-courses', { method: 'GET' });
      if (!res.ok) throw new Error('Failed to load enrollments');
      const data = await res.json();
      setList(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h2>My Enrollments</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="list-group">
        {list.map(c => (
          <div key={c._id || c.id} className="list-group-item">
            <strong>{c.title}</strong> — {c.description}
          </div>
        ))}
      </div>
    </div>
  );
}
