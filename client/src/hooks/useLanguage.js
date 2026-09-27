import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { loadLanguage } from '../i18n';

export function useLanguage() {
  const { i18n } = useTranslation();
  const [language, setLanguage] = useState(i18n.language || 'en');

  useEffect(() => {
    const dir = language === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', language);
  }, [language]);

  const toggleLanguage = () => {
    const next = language === 'en' ? 'ur' : 'en';
    setLanguage(next);
    loadLanguage(next).then(() => i18n.changeLanguage(next));
  };

  return { language, toggleLanguage };
}
