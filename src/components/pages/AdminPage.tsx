import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Download,
  Lock,
  LogOut,
  MessageSquare,
  RefreshCw,
  Users,
} from 'lucide-react';
import {
  clearLocalAnalytics,
  getLocalEvents,
  getLocalLeads,
} from '../../lib/analytics';

const TOKEN_KEY = 'velniq_admin_token';

type Stats = {
  storage: string;
  totals: { events: number; whatsappClicks: number; leads: number };
  bySource: Record<string, number>;
  byCampaign: Record<string, number>;
  recentEvents: Record<string, unknown>[];
  recentLeads: Record<string, unknown>[];
};

function buildLocalStats(): Stats {
  const events = getLocalEvents();
  const leads = getLocalLeads();
  const bySource: Record<string, number> = {};
  const byCampaign: Record<string, number> = {};

  for (const e of events) {
    const props = (e.props || {}) as Record<string, unknown>;
    const src = String(props.utm_source || props.source || 'direct');
    const camp = String(props.utm_campaign || 'none');
    bySource[src] = (bySource[src] || 0) + 1;
    byCampaign[camp] = (byCampaign[camp] || 0) + 1;
  }

  return {
    storage: 'local',
    totals: {
      events: events.length,
      whatsappClicks: events.filter(
        (e) => e.name === 'whatsapp_click' || e.name === 'ad_cta_click'
      ).length,
      leads: events.filter((e) => e.name === 'generate_lead').length || leads.length,
    },
    bySource,
    byCampaign,
    recentEvents: events.slice(0, 50),
    recentLeads: leads.slice(0, 50),
  };
}

export const AdminPage: React.FC = () => {
  const [password, setPassword] = useState('');
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [mode, setMode] = useState<'server' | 'local'>('server');

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setPassword('');
    } catch (err) {
      // Local fallback: allow login with VITE_ADMIN_PASSWORD if API unavailable
      const localPass = import.meta.env.VITE_ADMIN_PASSWORD as string | undefined;
      if (localPass && password === localPass) {
        const localToken = `local:${btoa(password)}`;
        localStorage.setItem(TOKEN_KEY, localToken);
        setToken(localToken);
        setMode('local');
        setPassword('');
      } else {
        setError(err instanceof Error ? err.message : 'Login failed');
      }
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
    setStats(null);
  };

  const loadStats = async () => {
    if (!token) return;
    setLoading(true);
    setError('');

    if (token.startsWith('local:')) {
      setMode('local');
      setStats(buildLocalStats());
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/admin/stats', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        if (res.status === 401) {
          logout();
          throw new Error('Session expired — log in again');
        }
        throw new Error('Could not load server stats');
      }
      const data = (await res.json()) as Stats;
      setMode('server');
      // Merge local browser events for fuller picture on this device
      const local = buildLocalStats();
      setStats({
        ...data,
        totals: {
          events: Math.max(data.totals.events, local.totals.events),
          whatsappClicks: data.totals.whatsappClicks + local.totals.whatsappClicks,
          leads: data.totals.leads + local.totals.leads,
        },
      });
    } catch (err) {
      setMode('local');
      setStats(buildLocalStats());
      setError(err instanceof Error ? `${err.message} — showing local browser data.` : 'Showing local data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) void loadStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const csv = useMemo(() => {
    if (!stats) return '';
    const rows = [['ts', 'name', 'utm_source', 'utm_campaign', 'source']];
    for (const e of stats.recentEvents) {
      const props = (e.props || {}) as Record<string, unknown>;
      rows.push([
        String(e.ts || ''),
        String(e.name || ''),
        String(props.utm_source || ''),
        String(props.utm_campaign || ''),
        String(props.source || ''),
      ]);
    }
    return rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  }, [stats]);

  const downloadCsv = () => {
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `velniq-events-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!token) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 pt-28 pb-16">
        <form
          onSubmit={login}
          className="w-full max-w-sm glass-card rounded-2xl p-6 sm:p-8 space-y-4 border border-slate-200 dark:border-slate-800"
        >
          <div className="flex items-center gap-2 text-slate-900 dark:text-white">
            <Lock className="w-5 h-5 text-brand-500" />
            <h1 className="text-xl font-extrabold font-display">Admin login</h1>
          </div>
          <p className="text-xs text-slate-500">
            Track WhatsApp clicks, ad leads, and UTM campaigns. Set{' '}
            <code className="text-[10px]">ADMIN_PASSWORD</code> on Vercel (and optionally{' '}
            <code className="text-[10px]">VITE_ADMIN_PASSWORD</code> for local fallback).
          </p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Password"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-500/40"
          />
          {error && <p className="text-xs text-red-500">{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary w-full justify-center">
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold font-display text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-brand-500" />
            Velniq Labs Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Storage: {stats?.storage || mode} · GA4/Meta fire when env IDs are set
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => void loadStats()} className="btn-secondary text-xs">
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </button>
          <button type="button" onClick={downloadCsv} className="btn-secondary text-xs" disabled={!stats}>
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => {
              if (confirm('Clear local browser analytics data?')) {
                clearLocalAnalytics();
                void loadStats();
              }
            }}
            className="text-xs font-semibold text-slate-500 hover:text-red-500 px-3"
          >
            Clear local
          </button>
          <button type="button" onClick={logout} className="btn-secondary text-xs">
            <LogOut className="w-3.5 h-3.5" />
            Log out
          </button>
        </div>
      </div>

      {error && (
        <p className="text-xs rounded-xl border border-amber-400/40 bg-amber-400/10 text-amber-800 dark:text-amber-200 px-4 py-3">
          {error}
        </p>
      )}

      {loading && !stats ? (
        <p className="text-sm text-slate-500">Loading…</p>
      ) : stats ? (
        <>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
              <p className="text-[10px] uppercase font-black tracking-wider text-slate-500">Events</p>
              <p className="text-3xl font-black font-display text-slate-900 dark:text-white mt-1">
                {stats.totals.events}
              </p>
            </div>
            <div className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
              <p className="text-[10px] uppercase font-black tracking-wider text-slate-500 flex items-center gap-1">
                <MessageSquare className="w-3 h-3" /> WhatsApp / Ad CTAs
              </p>
              <p className="text-3xl font-black font-display text-emerald-600 dark:text-emerald-400 mt-1">
                {stats.totals.whatsappClicks}
              </p>
            </div>
            <div className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
              <p className="text-[10px] uppercase font-black tracking-wider text-slate-500 flex items-center gap-1">
                <Users className="w-3 h-3" /> Leads
              </p>
              <p className="text-3xl font-black font-display text-brand-600 dark:text-brand-400 mt-1">
                {stats.totals.leads}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800 space-y-3">
              <h2 className="text-sm font-bold font-display">By UTM source</h2>
              <ul className="space-y-1.5 text-sm">
                {Object.entries(stats.bySource).length === 0 && (
                  <li className="text-slate-500 text-xs">No data yet — share ads with ?utm_source=</li>
                )}
                {Object.entries(stats.bySource)
                  .sort((a, b) => b[1] - a[1])
                  .map(([k, v]) => (
                    <li key={k} className="flex justify-between gap-2">
                      <span className="text-slate-700 dark:text-slate-300 truncate">{k}</span>
                      <span className="font-bold">{v}</span>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800 space-y-3">
              <h2 className="text-sm font-bold font-display">By campaign</h2>
              <ul className="space-y-1.5 text-sm">
                {Object.entries(stats.byCampaign).length === 0 && (
                  <li className="text-slate-500 text-xs">No campaigns yet</li>
                )}
                {Object.entries(stats.byCampaign)
                  .sort((a, b) => b[1] - a[1])
                  .map(([k, v]) => (
                    <li key={k} className="flex justify-between gap-2">
                      <span className="text-slate-700 dark:text-slate-300 truncate">{k}</span>
                      <span className="font-bold">{v}</span>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800 overflow-x-auto">
            <h2 className="text-sm font-bold font-display mb-3">Recent events</h2>
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                  <th className="py-2 pr-3">Time</th>
                  <th className="py-2 pr-3">Event</th>
                  <th className="py-2 pr-3">Source</th>
                  <th className="py-2">Campaign</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {stats.recentEvents.map((e, i) => {
                  const props = (e.props || {}) as Record<string, unknown>;
                  return (
                    <tr key={i}>
                      <td className="py-2 pr-3 whitespace-nowrap text-slate-500">
                        {String(e.ts || '').replace('T', ' ').slice(0, 19)}
                      </td>
                      <td className="py-2 pr-3 font-semibold">{String(e.name)}</td>
                      <td className="py-2 pr-3">{String(props.utm_source || props.source || '—')}</td>
                      <td className="py-2">{String(props.utm_campaign || '—')}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : null}
    </div>
  );
};
