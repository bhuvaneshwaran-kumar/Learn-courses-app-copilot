import React, { useEffect, useState } from 'react';
import { authFetch } from './api';

export default function CourseCatalog() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState(null);

  async function load() {
    setError(null);
    try {
      const res = await authFetch('/courses', { method: 'GET' });
      if (!res.ok) throw new Error('Failed to load courses');
      const data = await res.json();
      setCourses(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => { load(); }, []);

  async function enroll(courseId) {
    setError(null);
    try {
      const courseCode = courseId;
      const res = await authFetch(`/enroll`, { method: 'POST', body: JSON.stringify({ courseCode }) });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.message || d.error || 'Enroll failed');
      }
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function unenroll(courseId) {
    setError(null);
    try {
      // Unenroll is not yet supported by the backend; inform the user
      throw new Error('Unenroll is not supported yet');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h2>Course Catalog</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row">
        {courses.map(c => (
          <div className="col-12 col-md-6 mb-3" key={c._id || c.id}>
            <div className="card p-3 h-100">
              <h5>{c.title}</h5>
              <p className="mb-2">{c.description}</p>
              <div>
                <button className="btn btn-sm btn-primary" onClick={() => enroll(c.code || c.id)}>Enroll</button>
                <button className="btn btn-sm btn-outline-secondary ms-2" onClick={() => unenroll(c.code || c.id)}>Unenroll</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
