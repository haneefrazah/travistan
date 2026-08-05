import { useEffect } from 'react';
import { BRAND } from '../../lib/constants';

function setMeta(name, content) {
  let el = document.head.querySelector(`meta[property="${name}"], meta[name="${name}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(name.startsWith('og:') ? 'property' : 'name', name);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content || '');
}

export default function SEOHead({ title, description, path = '/', image }) {
  const pageTitle = title ? `${title} — Travistan` : `${BRAND.name} — ${BRAND.tagline}`;
  const desc = description || BRAND.description;
  const url = `${BRAND.url}${path}`;

  useEffect(() => {
    document.title = pageTitle;
    setMeta('description', desc);
    setMeta('og:title', pageTitle);
    setMeta('og:description', desc);
    setMeta('og:url', url);
    setMeta('og:image', image || '');
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', pageTitle);
    setMeta('twitter:description', desc);
  }, [pageTitle, desc, url, image]);

  return null;
}
