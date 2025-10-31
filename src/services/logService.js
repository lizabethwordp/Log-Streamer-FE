import axios from 'axios';

function resolveApiBaseUrl() {
  const fromEnv =
    (import.meta?.env && (import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_REACT_APP_API_URL)) || '';

  if (typeof fromEnv === 'string' && fromEnv.trim() !== '') return fromEnv;

  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}/api`;
  }

  // final safety net
  return 'http://10.0.0.1:9011/api';
}

const API_BASE_URL = resolveApiBaseUrl();

export const api = axios.create({
  baseURL: API_BASE_URL, // must be absolute
  timeout: 15000,
});

// ---------- Services ----------
export async function fetchServicesList() {
  // Backend supports GET /logs/services
  const res = await api.get('/logs/services');

  // Accept either ["svc-a","svc-b"] or { services: ["svc-a","svc-b"] } or [{name:"svc-a"}...]
  const raw = Array.isArray(res.data) ? res.data
           : Array.isArray(res.data?.services) ? res.data.services
           : [];

  // Extract names robustly
  const names = raw.map(s =>
    typeof s === 'string' ? s
    : s?.name ?? s?.service ?? ''
  ).filter(Boolean);

  // Unique + sorted -> return UI-friendly {value,label}
  const uniq = [...new Set(names)].sort();
  return uniq.map(name => ({ value: name, label: name }));
}


// ---------- Logs ----------

export async function fetchLogs(filters = {}) {
  const params = {
    keyword: filters.search || undefined,
    // level: filters.level || undefined,
    service: filters.service || undefined,
    start: filters.start || undefined,
    thread: filters.thread || undefined, 
    end: filters.end || undefined,
    size: Number.isFinite(filters.limit) ? filters.limit : 100,
  };

  Object.keys(params).forEach((k) => params[k] === undefined && delete params[k]);

  const res = await api.get('/logs/search', { params });

  if (Array.isArray(res.data)) return res.data;
  if (Array.isArray(res.data?.logs)) return res.data.logs;
  return [];
}
