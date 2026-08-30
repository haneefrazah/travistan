import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { StarRating } from './GuideCard';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { fadeInUp } from '../../lib/motion';
import { getEffectiveButtons } from '../../lib/buttons';
import { ButtonIcon } from '../../components/ui/ButtonIcons';

function VerifiedBadge({ isAgency }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const rows = [
    { key: 'identity' },
    { key: 'license' },
    { key: 'contact' },
  ];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        aria-label={isAgency ? t('guides.verifiedAgency') : t('guides.verifiedGuide')}
        className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold shadow-soft backdrop-blur border border-karakoram/10 transition-colors hover:border-karakoram/30"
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

function ContourWatermark() {
  return (
    <svg
      className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-32 opacity-[0.04] text-karakoram"
      preserveAspectRatio="none"
      viewBox="0 0 400 120"
      fill="none"
    >
      <path d="M0 30 Q50 0 100 30 T200 30 T300 30 T400 30" stroke="currentColor" strokeWidth="1.5" />
      <path d="M0 55 Q50 25 100 55 T200 55 T300 55 T400 55" stroke="currentColor" strokeWidth="1.5" />
      <path d="M0 80 Q50 50 100 80 T200 80 T300 80 T400 80" stroke="currentColor" strokeWidth="1.5" />
      <path d="M0 105 Q50 75 100 105 T200 105 T300 105 T400 105" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function ProviderCard({ guide }) {
  const { t } = useTranslation();
  const isAgency = guide.type === 'agency';
  const profileUrl = `/guides/${guide.slug}`;
  const buttons = getEffectiveButtons(guide);
  const whatsappBtn = buttons.find((b) => b.id === 'whatsapp');
  const otherBtn = buttons.find((b) => b !== whatsappBtn);

  return (
    <motion.div variants={fadeInUp} className="group h-full">
      <Card
        hover
        className="overflow-hidden h-full flex flex-col transition-all duration-300 group-hover:border-karakoram/25"
      >
        {/* Photo (clickable to profile) */}
        <div className="relative">
          <Link
            to={profileUrl}
            aria-label={guide.name}
            className="block overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-karakoram/40"
          >
            {guide.photoUrl ? (
              <img
                src={guide.photoUrl}
                alt={guide.name}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="w-full aspect-[4/3] bg-karakoram/10 flex items-center justify-center text-6xl">
                {isAgency ? '🏔️' : '🧭'}
              </div>
            )}
          </Link>

          <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5 z-10">
            <VerifiedBadge isAgency={isAgency} />
            {guide.featured && (
              <Badge className="bg-golden border-golden text-white shadow-soft">★ Featured</Badge>
            )}
          </div>
        </div>

        {/* Info panel: overlaps photo bottom */}
        <div className="relative -mt-6 flex-1 flex flex-col">
          <div className="mx-3 rounded-2xl bg-white border border-gray-100 shadow-soft px-4 py-4 flex-1 flex flex-col relative overflow-hidden">
            <ContourWatermark />

            <div className="relative">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
                <h3 className="text-lg font-bold text-karakoram leading-tight">{guide.name}</h3>
                <span className="inline-flex items-center rounded-full border border-karakoram/20 bg-karakoram/5 px-2 py-0.5 text-[11px] font-semibold text-karakoram">
                  {isAgency ? t('guides.types.agency') : t('guides.types.guide')}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 mb-2">
                <span className="inline-flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-karakoram" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {guide.location || t('guides.types.all')}
                </span>
                <span className="inline-flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-karakoram" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {guide.experienceYears} {t('guides.experience')}
                </span>
              </div>

              {guide.reviewCount > 0 && (
                <div className="flex items-center gap-2 mb-2">
                  <StarRating rating={guide.rating} />
                  <span className="text-sm text-gray-600 font-medium">
                    {Number(guide.rating || 0).toFixed(1)} · {guide.reviewCount} {t('guides.reviews')}
                  </span>
                </div>
              )}

              {guide.specialization && (
                <p className="text-sm text-gray-600 mb-2">{guide.specialization}</p>
              )}

              {(guide.languages || []).length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {(guide.languages || []).slice(0, 4).map((lang) => (
                    <span key={lang} className="px-2 py-0.5 bg-karakoram/5 text-karakoram/80 text-[11px] rounded-md">
                      {lang}
                    </span>
                  ))}
                </div>
              )}

              {/* Trust strip */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-gray-100 pt-3 mb-3 text-xs text-gray-500">
                <span className="inline-flex items-center gap-1">
                  <span className="text-mountain">✓</span> {t('guides.identityVerified')}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="text-mountain">✓</span> {t('guides.experienceVerified')}
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-2 mt-auto">
                {whatsappBtn && (
                  <Button
                    as="a"
                    href={whatsappBtn.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    size="sm"
                    className="flex-1"
                  >
                    <ButtonIcon name={whatsappBtn.icon} /> {whatsappBtn.label || t('guides.whatsapp')}
                  </Button>
                )}
                <Button as={Link} to={profileUrl} variant="primary" size="sm" className="flex-1">
                  {t('guides.viewProvider')} →
                </Button>
              </div>

              {!whatsappBtn && otherBtn && (
                <Button
                  as="a"
                  href={otherBtn.href}
                  {...(otherBtn.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  variant="outline"
                  size="sm"
                  className="w-full mt-2"
                >
                  <ButtonIcon name={otherBtn.icon} /> {otherBtn.label || t('guides.call')}
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export function ProviderGrid({ guides }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {guides.map((guide) => (
        <ProviderCard key={guide.id || guide.slug} guide={guide} />
      ))}
    </div>
  );
}
