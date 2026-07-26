/** Client-side analytics: UTM capture, GA4, Meta Pixel, and /api/track (+ local fallback). */

const UTM_KEY = 'velniq_utm';
const LOCAL_EVENTS_KEY = 'velniq_events';
const LOCAL_LEADS_KEY = 'velniq_leads';

export type UtmParams = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  landing_path?: string;
  captured_at?: string;
};

export type TrackEventName =
  | 'page_view'
  | 'whatsapp_click'
  | 'generate_lead'
  | 'quote_wizard_open'
  | 'ad_cta_click';

export type TrackPayload = {
  name: TrackEventName;
  props?: Record<string, string | number | boolean | undefined>;
};

export function captureUtmFromUrl(): UtmParams {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const next: UtmParams = {
    utm_source: params.get('utm_source') || undefined,
    utm_medium: params.get('utm_medium') || undefined,
    utm_campaign: params.get('utm_campaign') || undefined,
    utm_content: params.get('utm_content') || undefined,
    utm_term: params.get('utm_term') || undefined,
  };

  const hasUtm = Object.values(next).some(Boolean);
  if (hasUtm) {
    next.landing_path = window.location.pathname;
    next.captured_at = new Date().toISOString();
    sessionStorage.setItem(UTM_KEY, JSON.stringify(next));
    return next;
  }

  return getStoredUtm();
}

export function getStoredUtm(): UtmParams {
  if (typeof window === 'undefined') return {};
  try {
    const raw = sessionStorage.getItem(UTM_KEY);
    return raw ? (JSON.parse(raw) as UtmParams) : {};
  } catch {
    return {};
  }
}

function pushLocalEvent(entry: Record<string, unknown>) {
  try {
    const prev = JSON.parse(localStorage.getItem(LOCAL_EVENTS_KEY) || '[]') as unknown[];
    const next = [entry, ...prev].slice(0, 500);
    localStorage.setItem(LOCAL_EVENTS_KEY, JSON.stringify(next));
  } catch {
    /* ignore quota */
  }
}

export function getLocalEvents(): Record<string, unknown>[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_EVENTS_KEY) || '[]') as Record<string, unknown>[];
  } catch {
    return [];
  }
}

export function pushLocalLead(lead: Record<string, unknown>) {
  try {
    const prev = JSON.parse(localStorage.getItem(LOCAL_LEADS_KEY) || '[]') as unknown[];
    const next = [lead, ...prev].slice(0, 200);
    localStorage.setItem(LOCAL_LEADS_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
}

export function getLocalLeads(): Record<string, unknown>[] {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_LEADS_KEY) || '[]') as Record<string, unknown>[];
  } catch {
    return [];
  }
}

export function clearLocalAnalytics() {
  localStorage.removeItem(LOCAL_EVENTS_KEY);
  localStorage.removeItem(LOCAL_LEADS_KEY);
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export async function trackEvent(
  name: TrackEventName,
  props: Record<string, string | number | boolean | undefined> = {}
): Promise<void> {
  const utm = getStoredUtm();
  const payload = {
    name,
    props: {
      ...props,
      path: typeof window !== 'undefined' ? window.location.pathname : '',
      ...utm,
    },
    ts: new Date().toISOString(),
  };

  // GA4
  window.gtag?.('event', name, payload.props);

  // Meta
  if (name === 'whatsapp_click' || name === 'ad_cta_click') {
    window.fbq?.('track', 'Contact', { content_name: name });
  } else if (name === 'generate_lead') {
    window.fbq?.('track', 'Lead', { content_name: name });
  } else {
    window.fbq?.('trackCustom', name, payload.props);
  }

  pushLocalEvent(payload);

  try {
    await fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    });
  } catch {
    /* offline / no API — local fallback already saved */
  }
}

export function trackWhatsAppClick(source: string) {
  void trackEvent('whatsapp_click', { source });
}

export function getWhatsAppUrlTracked(
  message: string,
  source: string,
  baseUrlBuilder: (msg: string) => string
): string {
  // Fire-and-forget when user clicks; callers should still call trackWhatsAppClick onClick
  void source;
  return baseUrlBuilder(message);
}
