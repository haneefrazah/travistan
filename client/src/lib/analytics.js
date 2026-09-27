const GA_MEASUREMENT_ID = 'G-7Q4X7FSDDE';
const CLARITY_PROJECT_ID = 'xy8oowam0a';
const IS_PRODUCTION = import.meta.env.PROD;

// gtag.js + clarity.js are ~200 KB transferred, more than the app bundle itself.
// Neither is needed for the page to work, so they are gated behind the first
// real user interaction, with a timer only as a safety net for visitors who
// never interact.
const INTERACTION_EVENTS = ['pointerdown', 'keydown', 'touchstart', 'scroll'];
const FALLBACK_DELAY_MS = 20000;

let loadStarted = false;
let queuedPageViews = [];

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function flushPageViews() {
  const pending = queuedPageViews;
  queuedPageViews = [];

  for (const path of pending) {
    const payload = { page_path: path, page_title: document.title };
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', payload);
    } else {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(['event', 'page_view', payload]);
    }
  }

  if (pending.length && loadStarted) {
    import('@microsoft/clarity')
      .then((mod) => (mod.default || mod).event('page_view'))
      .catch(() => {});
  }
}

function startAnalytics() {
  if (!IS_PRODUCTION || loadStarted) return Promise.resolve();
  loadStarted = true;

  for (const type of INTERACTION_EVENTS) {
    window.removeEventListener(type, startAnalytics, true);
  }
  window.clearTimeout(fallbackTimer);

  return Promise.allSettled([
    import('@microsoft/clarity').then((mod) => (mod.default || mod).init(CLARITY_PROJECT_ID)),
    (async () => {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });
      await loadScript(`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`);
    })(),
  ]).then(flushPageViews);
}

let fallbackTimer;

export function initAnalytics() {
  if (!IS_PRODUCTION || loadStarted) return;

  for (const type of INTERACTION_EVENTS) {
    window.addEventListener(type, startAnalytics, { capture: true, passive: true });
  }
  fallbackTimer = window.setTimeout(startAnalytics, FALLBACK_DELAY_MS);
}

export function trackPageView(path) {
  if (!IS_PRODUCTION) return;
  queuedPageViews.push(path);
  if (loadStarted) flushPageViews();
}
