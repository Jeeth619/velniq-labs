/**
 * Shared event store for Vercel serverless.
 * Uses Upstash Redis when UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN are set.
 * Falls back to in-memory (single instance / cold-start limited).
 */

const EVENTS_KEY = 'velniq:events';
const LEADS_KEY = 'velniq:leads';
const MAX = 500;

/** @type {Array<Record<string, unknown>>} */
const memoryEvents = [];
/** @type {Array<Record<string, unknown>>} */
const memoryLeads = [];

function hasRedis() {
  return Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);
}

async function redisCommand(command) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  const res = await fetch(`${url}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
  });
  if (!res.ok) throw new Error(`Redis error ${res.status}`);
  return res.json();
}

export async function saveEvent(event) {
  if (hasRedis()) {
    await redisCommand(['LPUSH', EVENTS_KEY, JSON.stringify(event)]);
    await redisCommand(['LTRIM', EVENTS_KEY, 0, MAX - 1]);
    if (event.name === 'generate_lead') {
      await redisCommand(['LPUSH', LEADS_KEY, JSON.stringify(event)]);
      await redisCommand(['LTRIM', LEADS_KEY, 0, 199]);
    }
    return { storage: 'redis' };
  }

  memoryEvents.unshift(event);
  if (memoryEvents.length > MAX) memoryEvents.length = MAX;
  if (event.name === 'generate_lead') {
    memoryLeads.unshift(event);
    if (memoryLeads.length > 200) memoryLeads.length = 200;
  }
  return { storage: 'memory' };
}

export async function getStats() {
  /** @type {Record<string, unknown>[]} */
  let events = [];
  /** @type {Record<string, unknown>[]} */
  let leads = [];

  if (hasRedis()) {
    const ev = await redisCommand(['LRANGE', EVENTS_KEY, 0, MAX - 1]);
    const ld = await redisCommand(['LRANGE', LEADS_KEY, 0, 199]);
    events = (ev.result || []).map((s) => {
      try {
        return JSON.parse(s);
      } catch {
        return null;
      }
    }).filter(Boolean);
    leads = (ld.result || []).map((s) => {
      try {
        return JSON.parse(s);
      } catch {
        return null;
      }
    }).filter(Boolean);
  } else {
    events = [...memoryEvents];
    leads = [...memoryLeads];
  }

  const whatsappClicks = events.filter((e) => e.name === 'whatsapp_click' || e.name === 'ad_cta_click').length;
  const leadCount = events.filter((e) => e.name === 'generate_lead').length;

  /** @type {Record<string, number>} */
  const bySource = {};
  /** @type {Record<string, number>} */
  const byCampaign = {};

  for (const e of events) {
    const props = /** @type {Record<string, unknown>} */ (e.props || {});
    const src = String(props.utm_source || props.source || 'direct');
    const camp = String(props.utm_campaign || 'none');
    bySource[src] = (bySource[src] || 0) + 1;
    byCampaign[camp] = (byCampaign[camp] || 0) + 1;
  }

  return {
    storage: hasRedis() ? 'redis' : 'memory',
    totals: {
      events: events.length,
      whatsappClicks,
      leads: leadCount,
    },
    bySource,
    byCampaign,
    recentEvents: events.slice(0, 50),
    recentLeads: leads.slice(0, 50),
  };
}

export function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}

export function createSessionToken(password) {
  const day = new Date().toISOString().slice(0, 10);
  return Buffer.from(`velniq:${day}:${password}`).toString('base64url');
}

export function verifySessionToken(token, password) {
  if (!token || !password) return false;
  const expected = createSessionToken(password);
  return timingSafeEqual(token, expected);
}
