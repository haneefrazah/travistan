const GA_MEASUREMENT_ID = 'G-7Q4X7FSDDE';
const CLARITY_PROJECT_ID = 'xy8oowam0a';
const IS_PRODUCTION = import.meta.env.PROD;

let loadStarted = false;
let initPromise = null;

const idle = (timeout) =>
  new Promise((resolve) => {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(() => resolve(), { timeout });
      return;
    }
    window.setTimeout(resolve, 1);
  });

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

function sendPageView(path) {
  if (!IS_PRODUCTION) return;
  const payload = { page_path: path, page_title: document.title };

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', payload);
  } else {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(['event', 'page_view', payload]);
  }

  if (loadStarted) {
    import('@microsoft/clarity')
      .then((mod) => (mod.default || mod).event('page_view'))
      .catch(() => {});
  }
}

function startAnalytics() {
  if (!IS_PRODUCTION || loadStarted) return Promise.resolve();
  loadStarted = true;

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
  ]);
}

export function initAnalytics() {
  if (!IS_PRODUCTION || initPromise) return;
  initPromise = idle(4000).then(startAnalytics);
}

export function trackPageView(path) {
  sendPageView(path);
}
