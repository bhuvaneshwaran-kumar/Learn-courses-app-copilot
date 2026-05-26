import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authFetch } from './api';
import { useAuth } from '../context/AuthContext';

export default function RegisterForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { signIn } = useAuth();

  function validate() {
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return 'Invalid email';
    if (!password) return 'Password required';
    if (password.length < 8) return 'Password must be at least 8 characters';
    if (!/[0-9]/.test(password) || !/[a-zA-Z]/.test(password)) return 'Password must contain letters and numbers';
    if (password !== confirmation) return 'Passwords do not match';
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    const v = validate();
    if (v) return setError(v);
    setLoading(true);
    try {
      const res = await authFetch('/auth/register', { method: 'POST', body: JSON.stringify({ email, password, confirmation }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || data.error || 'Registration failed');
      // store token via context if returned
      if (data.token) signIn(data.token, data.email || email);
      // Confirmation removed: proceed to courses after registration
      navigate('/courses');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card p-3" style={{ maxWidth: 520 }}>
      <h2>Register</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="mb-3">
        <label className="form-label">Email</label>
        <input className="form-control" value={email} onChange={e => setEmail(e.target.value)} type="email" />
      </div>
      <div className="mb-3">
        <label className="form-label">Password</label>
        <input className="form-control" value={password} onChange={e => setPassword(e.target.value)} type="password" />
      </div>
      <div className="mb-3">
        <label className="form-label">Confirm Password</label>
        <input className="form-control" value={confirmation} onChange={e => setConfirmation(e.target.value)} type="password" />
      </div>
      <div>
        <button className="btn btn-primary" disabled={loading} type="submit">{loading ? 'Registering...' : 'Register'}</button>
      </div>
    </form>
  );
}
