import { createSessionToken, timingSafeEqual } from '../_lib/store.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const password = process.env.ADMIN_PASSWORD || process.env.VITE_ADMIN_PASSWORD || '';
  if (!password) {
    return res.status(503).json({
      error: 'ADMIN_PASSWORD not configured on server',
      hint: 'Set ADMIN_PASSWORD in Vercel env vars',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const attempt = String(body.password || '');
    if (!timingSafeEqual(attempt, password)) {
      return res.status(401).json({ error: 'Invalid password' });
    }

    const token = createSessionToken(password);
    return res.status(200).json({ ok: true, token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Login failed' });
  }
}
