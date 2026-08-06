import clarity from '@microsoft/clarity';

const GA_MEASUREMENT_ID = 'G-7Q4X7FSDDE';
const CLARITY_PROJECT_ID = 'xy8oowam0a';
const IS_PRODUCTION = import.meta.env.PROD;

let loaded = false;

export function initAnalytics() {
  if (!IS_PRODUCTION || loaded) return;
  loaded = true;

  clarity.init(CLARITY_PROJECT_ID);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

export function trackPageView(path) {
  if (IS_PRODUCTION) {
    clarity.event('page_view');
  }
  if (!IS_PRODUCTION || typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: document.title,
  });
}
