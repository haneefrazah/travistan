import { API_BASE } from './api';

const LEAD_TYPE = 'whatsapp';

export function trackWhatsAppClick(guide) {
  if (!guide?.slug) return;
  const url = `${API_BASE}/api/guides/${encodeURIComponent(guide.slug)}/leads`;
  const payload = new Blob([JSON.stringify({ type: LEAD_TYPE })], { type: 'application/json' });

  try {
    if (navigator.sendBeacon) {
      navigator.sendBeacon(url, payload);
      return;
    }
  } catch {
    // fall through to fetch
  }
  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: payload,
    keepalive: true,
  }).catch(() => {});
}