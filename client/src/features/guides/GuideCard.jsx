import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { fadeInUp } from '../../lib/motion';
import { getEffectiveButtons } from '../../lib/buttons';
import { ButtonIcon } from '../../components/ui/ButtonIcons';
import { titleCase, normalizeLanguages } from '../../lib/format';

export function StarRating({ rating, size = 'w-4 h-4' }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`${size} ${star <= Math.round(rating || 0) ? 'text-golden' : 'text-gray-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function GuideCard({ guide, compact = false }) {
  const { t } = useTranslation();
  const isAgency = guide.type === 'agency';
  const isRental = guide.type === 'rental';
  const langs = normalizeLanguages(guide.languages).slice(0, 3);
  const isLogo = (url) => typeof url === 'string' && url.startsWith('data:');

  return (
    <motion.div variants={fadeInUp} className="h-full">
      <Card hover className="overflow-hidden h-full flex flex-col">
        <div className="relative">
          {guide.photoUrl ? (
            isLogo(guide.photoUrl) ? (
              <div className={`w-full ${compact ? 'h-40' : 'h-48'} bg-gray-50 flex items-center justify-center p-6`}>
                <img src={guide.photoUrl} alt={guide.name} loading="lazy" className="w-full h-full object-contain" />
              </div>
            ) : (
              <img
                src={guide.photoUrl}
                alt={guide.name}
                loading="lazy"
                className={`w-full object-cover ${compact ? 'h-40' : 'h-48'}`}
              />
            )
          ) : (
            <div className={`w-full ${compact ? 'h-40' : 'h-48'} bg-karakoram/10 flex items-center justify-center`}>
              <span className="text-4xl">{isAgency ? '🏔️' : isRental ? '🚙' : '🧭'}</span>
            </div>
          )}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {guide.verificationStatus === 'verified' ? (
              <Badge className="bg-white/95 border-white text-karakoram shadow-soft">
                <svg className="w-3 h-3 text-mountain" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {isAgency ? t('guides.verifiedAgency') : t('guides.verifiedGuide')}
              </Badge>
            ) : (
              <Badge className="bg-amber-50/95 border-amber-200 text-amber-700 shadow-soft">
                <svg className="w-3 h-3 text-amber-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v5c0 .27.108.512.293.695l3.5 3.5a.75.75 0 001.06-1.06l-3.353-3.354V5z" clipRule="evenodd" />
                </svg>
                {t('guides.verificationPending')}
              </Badge>
            )}
          </div>
        </div>

        <div className="p-5 flex-1 flex flex-col">
          <h3 className="text-lg font-bold text-karakoram capitalize">{guide.name}</h3>
          <p className="text-sm text-gray-500 mb-2">{titleCase(guide.location)}</p>
          {guide.reviewCount > 0 && (
            <div className="flex items-center gap-2">
              <StarRating rating={guide.rating} />
              <span className="text-sm text-gray-500">
                {guide.rating || 0} ({guide.reviewCount || 0})
              </span>
            </div>
          )}

          <div className="mt-3 flex flex-wrap gap-1.5">
            {langs.map((lang) => (
              <span key={lang} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-md capitalize">
                {lang}
              </span>
            ))}
          </div>

          <p className="text-sm text-gray-600 mt-2">{guide.specialization}</p>
          <p className="text-sm text-gray-500 mt-1">
            {guide.experienceYears} {t('guides.experience')}
          </p>

          <p className="text-lg font-bold text-karakoram mt-auto pt-3">
            {guide.pricePerConsultation > 0 ? (
              <>
                PKR {Number(guide.pricePerConsultation).toLocaleString()}
                <span className="text-xs font-normal text-gray-500"> / {t('guides.perConsultation')}</span>
              </>
            ) : (
              <span className="text-sm font-normal text-gray-500">{t('guides.priceOnRequest')}</span>
            )}
          </p>

          <div className={`flex ${compact ? 'flex-col mt-4' : 'flex-wrap gap-2 mt-4'}`}>
            {compact ? (
              <Button as={Link} to={`/guides/${guide.slug}`} variant="primary" size="md" className="w-full">
                {t('guides.viewProfile')}
              </Button>
            ) : (
              <>
                {getEffectiveButtons(guide).map((btn) => (
                  <Button
                    key={btn.id}
                    as="a"
                    href={btn.href}
                    {...(btn.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    variant="outline"
                    size="sm"
                  >
                    <ButtonIcon name={btn.icon} /> {btn.label || t(btn.labelKey)}
                  </Button>
                ))}
                <Button as={Link} to={`/guides/${guide.slug}`} variant="primary" size="sm">
                  {t('guides.viewProfile')}
                </Button>
              </>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

export function GuideGrid({ guides }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {guides.map((guide) => (
        <GuideCard key={guide.id || guide.slug} guide={guide} />
      ))}
    </div>
  );
}
