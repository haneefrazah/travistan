import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { NAV_LINKS } from '../../lib/constants';
import { useLanguage } from '../../hooks/useLanguage';

export default function Navbar() {
  const { t } = useTranslation();
  const { language, toggleLanguage } = useLanguage();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const DARK_HEADER_PREFIXES = ['/', '/road-status', '/guides', '/about', '/contact'];
  const hasDarkHeader = DARK_HEADER_PREFIXES.some((p) =>
    p === '/' ? location.pathname === '/' : location.pathname.startsWith(p)
  );
  const solid = scrolled || !hasDarkHeader;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${solid ? 'py-3' : 'py-5'}`}>
        <div className="mx-auto max-w-6xl px-4">
          <nav
            className={`flex items-center justify-between rounded-full px-4 sm:px-5 h-14 transition-all duration-500 ${
              solid ? 'bg-white/75 backdrop-blur-xl border border-karakoram/10 shadow-card' : 'bg-transparent'
            }`}
          >
            <Link to="/" className="flex items-center gap-2" aria-label="Travistan home">
              <img src="/img/logo-128.png" alt="" width={32} height={32} className="w-8 h-8 object-contain" />
              <span className={`text-lg font-bold tracking-tight transition-colors ${solid ? 'text-karakoram' : 'text-white'}`}>
                Travistan
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? solid
                        ? 'bg-karakoram/10 text-karakoram'
                        : 'bg-white/15 text-white'
                      : solid
                        ? 'text-gray-600 hover:text-karakoram'
                        : 'text-white/85 hover:text-white'
                  }`}
                >
                  {t(`nav.${link.key}`)}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center">
              <button
                onClick={toggleLanguage}
                className={`px-3 py-1.5 text-sm font-semibold rounded-full border transition-colors ${
                  solid ? 'text-karakoram border-karakoram/20 hover:bg-karakoram/5' : 'text-white border-white/40 hover:bg-white/10'
                }`}
                aria-label="Toggle language"
              >
                {language === 'en' ? 'اردو' : 'EN'}
              </button>
            </div>

            <button
              className="md:hidden p-2"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              <svg className={`w-6 h-6 ${mobileOpen || solid ? 'text-karakoram' : 'text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </nav>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-karakoram pt-24 px-6 md:hidden menu-enter">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-3xl font-bold py-2 ${location.pathname === link.path ? 'text-golden' : 'text-white'}`}
              >
                {t(`nav.${link.key}`)}
              </Link>
            ))}
            <button
              onClick={toggleLanguage}
              className="mt-6 self-start px-4 py-2 rounded-full border border-white/40 text-white font-semibold"
            >
              {language === 'en' ? 'اردو' : 'EN'}
            </button>
          </nav>
        </div>
      )}
    </>
  );
}
