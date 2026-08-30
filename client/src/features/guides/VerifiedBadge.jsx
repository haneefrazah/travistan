import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function VerifiedBadge({ isAgency, className = '', light = false }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const rows = [{ key: 'identity' }, { key: 'license' }, { key: 'contact' }];

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        aria-label={isAgency ? t('guides.verifiedAgency') : t('guides.verifiedGuide')}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold shadow-soft backdrop-blur border transition-colors ${
          light
            ? 'bg-white/95 text-karakoram border-white/60 hover:border-karakoram/30'
            : 'bg-karakoram/10 text-karakoram border-karakoram/20 hover:border-karakoram/40'
        }`}
      >
        <svg className="w-3.5 h-3.5 text-karakoram" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.671 2 12.225 2 7c0-.681.056-1.35.166-2.001zm8.14 9.773a.75.75 0 01-1.024-.274l-2.25-3.75a.75.75 0 111.29-.766l1.76 2.933 3.868-5.32a.75.75 0 011.243.838l-4.5 6.75a.75.75 0 01-.79.339z" clipRule="evenodd" />
        </svg>
        <span className="text-karakoram">{t('guides.travistanVerified')}</span>
        <svg className="w-3 h-3 text-karakoram/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-2 z-30 w-56 rounded-xl bg-white shadow-card border border-gray-100 p-3">
          <p className="text-xs font-bold text-karakoram mb-2">{t('guides.verifiedTitle')}</p>
          <ul className="space-y-1.5">
            {rows.map((row) => (
              <li key={row.key} className="flex items-center gap-2 text-xs text-gray-600">
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-mountain/10 text-mountain shrink-0">
                  <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                {t(`guides.verified.${row.key}`)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
