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
import VerifiedBadge from './VerifiedBadge';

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
  const [open, setOpen] = useState(false);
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
        {/* Photo (clickable to profile) — grows to fill the space when middle info closes */}
        <motion.div
          animate={open ? { scale: 1.02 } : { scale: 1 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="relative flex-1 min-h-0"
        >
          <div className="relative h-full min-h-[200px]">
            <Link
              to={profileUrl}
              aria-label={guide.name}
              className="block absolute inset-0 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-karakoram/40"
            >
              {guide.photoUrl ? (
                <img
                  src={guide.photoUrl}
                  alt={guide.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full bg-karakoram/10 flex items-center justify-center text-6xl">
                  {isAgency ? '🏔️' : '🧭'}
                </div>
              )}
            </Link>

            {/* Bottom gradient so name stays readable over any photo */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent z-10" />

            {/* Name — always visible, even when photo enlarges */}
            <div className="absolute inset-x-0 bottom-0 p-4 pb-3 z-10">
              <h3 className="text-white text-lg font-bold leading-tight drop-shadow-sm line-clamp-2">
                {guide.name}
              </h3>
              {guide.location && (
                <p className="text-white/85 text-xs mt-0.5 truncate flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span className="truncate">{guide.location}</span>
                </p>
              )}
            </div>

            {/* Logo / verified badge — padded so it is never cut off */}
            <div className="absolute top-4 left-4 right-4 flex flex-wrap items-start gap-1.5 z-10">
              <VerifiedBadge guide={guide} light />
              {guide.featured && (
                <Badge className="bg-golden border-golden text-white shadow-soft">★ Featured</Badge>
              )}
            </div>
          </div>
        </motion.div>

        {/* Info panel: overlaps photo bottom */}
        <div className="relative -mt-6 flex flex-col">
          <div className="mx-3 rounded-2xl bg-white border border-gray-100 shadow-soft px-4 py-4 flex-1 flex flex-col relative overflow-hidden">
            <ContourWatermark />

            {/* Middle info — collapses (shuts) when bottom is hovered */}
            <div className="relative overflow-hidden">
              <motion.div
                animate={open ? { height: 0, opacity: 0, marginBottom: 0 } : { height: 'auto', opacity: 1, marginBottom: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="overflow-hidden"
              >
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

                {/* Trust strip */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-gray-100 pt-3 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1">
                    <span className="text-mountain">✓</span> {t('guides.identityVerified')}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="text-mountain">✓</span> {t('guides.experienceVerified')}
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Bottom CTAs — fixed, hover trigger */}
            <div
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
              className="relative mt-auto pt-3"
            >
              <div className="flex flex-col sm:flex-row gap-2">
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
