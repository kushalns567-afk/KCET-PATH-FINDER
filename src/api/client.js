/**
 * KCET Pathfinder — Centralized API Client
 * All backend calls go through this module.
 * Base URL: http://localhost:5000/api
 */

const BASE_URL = 'http://localhost:5000/api';

/** Internal fetch wrapper with auth header injection */
async function request(method, path, body = null) {
  const token = localStorage.getItem('kcet_token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const options = { method, headers };
  if (body) options.body = JSON.stringify(body);

  const res = await fetch(`${BASE_URL}${path}`, options);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || `Request failed: ${res.status}`);
  }
  return data;
}

const get  = (path)         => request('GET',    path);
const post = (path, body)   => request('POST',   path, body);
const put  = (path, body)   => request('PUT',    path, body);
const del  = (path)         => request('DELETE', path);

// ─── Auth ────────────────────────────────────────────────────────────────────
export const authApi = {
  register:    (payload)         => post('/auth/register', payload),
  login:       (email, pass)     => post('/auth/login', { email, password: pass }),
  googleLogin: (credential)      => post('/auth/google', { credential }),
  me:          ()                => get('/auth/me'),
  updateProfile: (payload)       => put('/auth/profile', payload),
};

// ─── Colleges ────────────────────────────────────────────────────────────────
export const collegesApi = {
  list:    (params = {}) => {
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v != null && v !== ''))
    ).toString();
    return get(`/colleges${qs ? `?${qs}` : ''}`);
  },
  get:     (id)          => get(`/colleges/${id}`),
  create:  (payload)     => post('/colleges', payload),
  meta:    ()            => get('/colleges/meta/data'),
};

// ─── Predictions ─────────────────────────────────────────────────────────────
export const predictApi = {
  run: (payload) => post('/predict', payload),
};

// ─── Option Entry ─────────────────────────────────────────────────────────────
export const optionsApi = {
  list:   ()           => get('/options'),
  sync:   (options)    => post('/options/sync', { options }),
  clear:  ()           => del('/options'),
};

// ─── Feedback ────────────────────────────────────────────────────────────────
export const feedbackApi = {
  submit:  (payload) => post('/feedback', payload),
  stats:   ()        => get('/feedback'),
};

// ─── Health ──────────────────────────────────────────────────────────────────
export const healthApi = {
  check: () => get('/health'),
};

// ─── Token helpers ───────────────────────────────────────────────────────────
export function saveToken(token) {
  localStorage.setItem('kcet_token', token);
}

export function clearToken() {
  localStorage.removeItem('kcet_token');
}

export function getToken() {
  return localStorage.getItem('kcet_token');
}
