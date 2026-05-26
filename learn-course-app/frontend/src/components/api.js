const VITE_CODESPACE_NAME = import.meta.env.VITE_CODESPACE_NAME;
const baseHost = VITE_CODESPACE_NAME ? `${VITE_CODESPACE_NAME}-8000.app.github.dev` : 'localhost:8000';
const origin = VITE_CODESPACE_NAME ? `https://${baseHost}` : `http://${baseHost}`;
export const API_BASE = `${origin}/api`;

export function authFetch(path, opts = {}) {
  const token = localStorage.getItem('learn_app_token');
  const headers = opts.headers ? { ...opts.headers } : {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  headers['Content-Type'] = headers['Content-Type'] || 'application/json';
  return fetch(`${API_BASE}${path}`, { ...opts, headers });
}

export function logout() {
  localStorage.removeItem('learn_app_token');
}
