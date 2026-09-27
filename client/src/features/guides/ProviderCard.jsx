import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { StarRating } from './GuideCard';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { getEffectiveButtons } from '../../lib/buttons';
import { ButtonIcon } from '../../components/ui/ButtonIcons';
import { trackWhatsAppClick } from '../../lib/leads';
import { titleCase } from '../../lib/format';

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
  const isRental = guide.type === 'rental';
  const photoIsUpload = guide.photoIsUpload ?? (guide.photoUrl || '').startsWith('data:');
  const typeLabel = isAgency
    ? t('guides.typeLabels.agency')
    : isRental
      ? t('guides.typeLabels.rental')
      : t('guides.typeLabels.guide');
  const typeBadgeClass = isAgency
    ? 'bg-golden-strong/10 text-golden-strong border-golden-strong/25'
    : isRental
      ? 'bg-karakoram/10 text-karakoram border-karakoram/20'
      : 'bg-mountain/10 text-mountain border-mountain/20';
  const profileUrl = `/guides/${guide.slug}`;
  const buttons = getEffectiveButtons(guide);
  const whatsappBtn = buttons.find((b) => b.id === 'whatsapp');
  const otherBtn = buttons.find((b) => b !== whatsappBtn);

  return (
    <div className="group h-full">
      <Card
        hover
        className="overflow-hidden h-full flex flex-col transition-all duration-300 group-hover:border-karakoram/25"
      >
        {/* Photo on top — classic card look */}
        <div className="relative overflow-hidden [perspective:1200px]">
          <div className="[transform-style:preserve-3d] transition-transform duration-700 ease-in-out group-hover:[transform:rotateY(360deg)] motion-reduce:transition-none motion-reduce:[transform:none]">
            <Link
              to={profileUrl}
              aria-label={guide.name}
              className="block overflow-hidden [backface-visibility:hidden] focus:outline-none focus-visible:ring-2 focus-visible:ring-karakoram/40"
            >
              {guide.photoUrl ? (
                photoIsUpload ? (
                  <div className="w-full aspect-[4/3] bg-gray-50 flex items-center justify-center p-3">
                    <img
                      src={guide.photoUrl}
                      srcSet={guide.photoSrcSet || undefined}
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
                      alt={guide.name}
                      width={640}
                      height={480}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <img
                    src={guide.photoUrl}
                    srcSet={guide.photoSrcSet || undefined}
                    sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
                    alt={guide.name}
                    width={640}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )
              ) : (
                <div className="w-full aspect-[4/3] bg-karakoram/10 flex items-center justify-center text-6xl">
                  {isAgency ? '🏔️' : isRental ? '🚙' : '🧭'}
                </div>
              )}
            </Link>
          </div>

          <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5 z-10">
            {guide.featured && (
              <Badge className="bg-golden-strong border-golden-strong text-white shadow-soft">★ Featured</Badge>
            )}
          </div>
        </div>

        {/* Info panel: overlaps photo bottom */}
        <div className="relative -mt-6 flex-1 flex flex-col">
          <div className="mx-3 rounded-2xl bg-white border border-gray-100 shadow-soft px-4 py-4 flex-1 flex flex-col relative overflow-hidden">
            <ContourWatermark />

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-1">
                <h2 className="text-lg font-bold text-karakoram leading-tight min-w-0">{guide.name}</h2>
                <Badge className={`${typeBadgeClass} shrink-0 ms-auto`}>{typeLabel}</Badge>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500 mb-2">
                <span className="inline-flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-karakoram" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {titleCase(guide.location) || t('guides.types.all')}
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

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-2 mt-auto">
                {whatsappBtn && (
                  <Button
                    as="a"
                    href={whatsappBtn.href}
                    onClick={() => trackWhatsAppClick(guide)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    size="sm"
                    className="flex-1"
                  >
                    <ButtonIcon name={whatsappBtn.icon} /> {whatsappBtn.label || t('guides.whatsapp')}
                  </Button>
                )}
                <Button as={Link} to={profileUrl} variant="accent" size="sm" className="flex-1">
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
    </div>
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