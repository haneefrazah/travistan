import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const ITEMS = ['cnic', 'license', 'other'];

export default function VerifiedBadge({ guide, className = '', light = false }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const verified = guide?.verificationStatus === 'verified';
  const items = guide?.verificationItems || [];

  const isAgency = guide?.type === 'agency';

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        aria-label={verified ? t('guides.verifiedGuide') : t('guides.verificationPending')}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold shadow-soft backdrop-blur border transition-colors ${
          verified
            ? light
              ? 'bg-white/95 text-karakoram border-white/60 hover:border-karakoram/30'
              : 'bg-karakoram/10 text-karakoram border-karakoram/20 hover:border-karakoram/40'
            : light
              ? 'bg-amber-50/95 text-amber-700 border-amber-200/70 hover:border-amber-500/40'
              : 'bg-amber-50 text-amber-700 border-amber-200 hover:border-amber-500/40'
        }`}
      >
        <svg
          className={`w-3.5 h-3.5 ${verified ? 'text-karakoram' : 'text-amber-600'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          {verified ? (
            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.671 2 12.225 2 7c0-.681.056-1.35.166-2.001zm8.14 9.773a.75.75 0 01-1.024-.274l-2.25-3.75a.75.75 0 111.29-.766l1.76 2.933 3.868-5.32a.75.75 0 011.243.838l-4.5 6.75a.75.75 0 01-.79.339z" clipRule="evenodd" />
          ) : (
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .27.108.512.293.695l3.5 3.5a.75.75 0 001.06-1.06l-3.353-3.354V5z" clipRule="evenodd" />
          )}
        </svg>
        <span className={verified ? 'text-karakoram' : 'text-amber-700'}>
          {verified ? t('guides.travistanVerified') : t('guides.verificationPending')}
        </span>
        <svg className={`w-3 h-3 ${verified ? 'text-karakoram/50' : 'text-amber-600/60'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-2 z-50 w-56 rounded-xl bg-white shadow-card border border-gray-100 p-3">
          <p className="text-xs font-bold text-karakoram mb-2">
            {verified ? t('guides.verifiedTitle') : t('guides.verificationPendingTitle')}
          </p>
          <ul className="space-y-1.5">
            {ITEMS.map((item) => {
              const done = verified && items.includes(item);
              return (
                <li key={item} className="flex items-center gap-2 text-xs text-gray-600">
                  <span
                    className={`inline-flex items-center justify-center w-4 h-4 rounded-full shrink-0 ${
                      done ? 'bg-mountain/10 text-mountain' : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {done ? (
                      <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 12h12" />
                      </svg>
                    )}
                  </span>
                  {done ? t(`guides.verified.${item}`) : t(`guides.verified.${item}Pending`)}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
