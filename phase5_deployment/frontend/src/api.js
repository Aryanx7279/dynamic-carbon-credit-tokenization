/**
 * api.js — Central API base URL resolver.
 *
 * In development (npm run dev):
 *   VITE_API_BASE_URL is undefined → falls back to '' (empty string),
 *   so fetch('/api/v1/...') is used, which Vite proxies to localhost:8000.
 *
 * In production (npm run build / Vercel):
 *   VITE_API_BASE_URL = 'https://carbon-credit-backend.onrender.com'
 *   so fetch('https://carbon-credit-backend.onrender.com/api/v1/...') is used directly.
 */
const BASE = import.meta.env.VITE_API_BASE_URL || ''

export const API = `${BASE}/api/v1`
