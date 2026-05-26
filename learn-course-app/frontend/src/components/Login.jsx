import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authFetch } from './api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { signIn } = useAuth();

  async function handleLogin(e) {
    e.preventDefault();
    setError(null);
    try {
      const res = await authFetch('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || data.error || 'Login failed');
      if (data.token) signIn(data.token, data.email || email);
      navigate('/courses');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleLogin} className="card p-3" style={{ maxWidth: 520 }}>
      <h2>Login</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="mb-3">
        <label className="form-label">Email</label>
        <input className="form-control" value={email} onChange={e => setEmail(e.target.value)} type="email" />
      </div>
      <div className="mb-3">
        <label className="form-label">Password</label>
        <input className="form-control" value={password} onChange={e => setPassword(e.target.value)} type="password" />
      </div>
      <div>
        <button className="btn btn-primary" type="submit">Login</button>
      </div>
    </form>
  );
}
