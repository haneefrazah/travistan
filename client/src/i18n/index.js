import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './en.json';

i18n.use(initReactI18next).init({
  resources: { en: { translation: en } },
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

const loaded = new Set(['en']);

// English ships in the main bundle. Urdu is 19 KB of JSON that most sessions
// never render, so it is code-split and fetched the first time a reader
// switches language instead of being parsed on every page load.
const loaders = {
  ur: () => import('./ur.json').then((mod) => mod.default),
};

export function loadLanguage(lng) {
  if (loaded.has(lng)) return Promise.resolve();

  const load = loaders[lng];
  if (!load) return Promise.resolve();

  return load().then((bundle) => {
    loaded.add(lng);
    i18n.addResourceBundle(lng, 'translation', bundle, true, true);
  });
}

export default i18n;
