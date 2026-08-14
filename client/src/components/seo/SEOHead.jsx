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

function setCanonical(url) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

export default function SEOHead({ title, description, path = '/', image }) {
  const pageTitle = title ? `${title} | ${BRAND.name}` : BRAND.seoTitle;
  const desc = description || BRAND.description;
  const url = `${BRAND.url}${path}`;
  const ogImage =
    image && !image.startsWith('data:') ? image : `${BRAND.url}/og-image.png`;

  useEffect(() => {
    document.title = pageTitle;
    setCanonical(url);
    setMeta('description', desc);
    setMeta('og:type', 'website');
    setMeta('og:site_name', BRAND.name);
    setMeta('og:locale', 'en');
    setMeta('og:title', pageTitle);
    setMeta('og:description', desc);
    setMeta('og:url', url);
    setMeta('og:image', ogImage);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', pageTitle);
    setMeta('twitter:description', desc);
    setMeta('twitter:image', ogImage);
  }, [pageTitle, desc, url, ogImage]);

  return null;
}
