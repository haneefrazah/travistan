import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEOHead from '../components/seo/SEOHead';
import JsonLd from '../components/seo/JsonLd';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';
import { Field, Input, Textarea } from '../components/ui/Fields';
import { PageSkeleton } from '../components/ui/Skeleton';
import { useGuide } from '../hooks/useGuides';
import { api } from '../lib/api';
import { StarRating } from '../features/guides/GuideCard';
import { getEffectiveButtons } from '../lib/buttons';
import { ButtonIcon } from '../components/ui/ButtonIcons';
import { titleCase } from '../lib/format';
import { trackWhatsAppClick } from '../lib/leads';

function ContourWatermark({ className = '' }) {
  return (
    <svg
      className={`pointer-events-none absolute inset-x-0 bottom-0 w-full h-32 opacity-[0.05] text-karakoram ${className}`}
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

function ServiceTile({ label }) {
  let icon;
  const l = (label || '').toLowerCase();
  if (/(trek|hike|mount|climb)/.test(l)) {
    icon = 'M12 2l1.6 4.2L18 8l-4.4 1.8L12 14l-1.6-4.2L6 8l4.4-1.8L12 2z';
  } else if (/(jeep|drive|road|tour|transport)/.test(l)) {
    icon = 'M5 11l1.5-4.5A2 2 0 018.4 5h7.2a2 2 0 011.9 1.5L19 11m-14 0h14m-14 0v6m14-6v6M7 17h0m10 0h0';
  } else if (/(culture|culture|photo|photograph|history|heritage)/.test(l)) {
    icon = 'M3 9a2 2 0 012-2h2L9 5h6l2 2h2a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V9zm9 1a4 4 0 100 8 4 4 0 000-8zm0 2a2 2 0 110 4 2 2 0 010-4z';
  } else {
    icon = 'M12 3l1.9 1.9a2 2 0 001.4.6H17a2 2 0 012 2v1.7c0 .5.2 1 .6 1.4l1.4 1.4a2 2 0 010 2.8l-1.4 1.4a2 2 0 00-.6 1.4V19a2 2 0 01-2 2h-1.7a2 2 0 00-1.4.6l-1.9 1.4-1.9-1.4a2 2 0 00-1.4-.6H7a2 2 0 01-2-2v-1.7c0-.5-.2-1-.6-1.4L3 13.9a2 2 0 010-2.8l1.4-1.4a2 2 0 00.6-1.4V7a2 2 0 012-2h1.7c.5 0 1-.2 1.4-.6L12 3z';
  }
  return (
    <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50/50 px-3 py-2.5">
      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-karakoram/10 text-karakoram shrink-0">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
        </svg>
      </span>
      <span className="text-sm text-gray-700">{label}</span>
    </div>
  );
}

function ReviewForm({ slug }) {
  const { t } = useTranslation();
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState('');
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus(null);
    if (!author.trim()) {
      setStatus({ type: 'error', text: t('guides.nameRequired') });
      return;
    }
    if (rating < 1) {
      setStatus({ type: 'error', text: t('guides.ratingRequired') });
      return;
    }
    setSending(true);
    try {
      await api.submitReview(slug, { author, rating, text });
      setStatus({ type: 'success', text: t('guides.reviewSubmitted') });
      setAuthor('');
      setRating(0);
      setText('');
    } catch (err) {
      setStatus({ type: 'error', text: err.message || t('common.error') });
    } finally {
      setSending(false);
    }
  }

  return (
    <Card className="p-6">
      <h2 className="text-lg font-bold text-karakoram mb-4">{t('guides.leaveReview')}</h2>
      {status && <Alert type={status.type}>{status.text}</Alert>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label={t('guides.yourName')}>
            <Input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="James W." />
          </Field>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('guides.yourRating')}</label>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(0)}
                  onClick={() => setRating(star)}
                  aria-label={`${star} star${star > 1 ? 's' : ''}`}
                  className="p-0.5"
                >
                  <svg
                    className={`w-7 h-7 transition-colors ${
                      star <= (hover || rating) ? 'text-golden-strong' : 'text-gray-200'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>
        <Field label={t('guides.yourReview')}>
          <Textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} />
        </Field>
        <Button type="submit" disabled={sending}>
          {sending ? t('common.loading') : t('guides.submitReview')}
        </Button>
      </form>
    </Card>
  );
}

export default function GuideProfilePage() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const { guide, reviews, loading, error } = useGuide(slug);

  if (loading) return <PageSkeleton />;

  if (error || !guide) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-karakoram mb-3">{t('guides.noResults')}</h1>
        <p className="text-gray-500 mb-6">{error || t('notFound.message')}</p>
        <Button as={Link} to="/guides" variant="outline">
          {t('guides.title')}
        </Button>
      </div>
    );
  }

  const isAgency = guide.type === 'agency';
  const isRental = guide.type === 'rental';
  const photoIsUpload = guide.photoIsUpload ?? (guide.photoUrl || '').startsWith('data:');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': isAgency ? 'TravelAgency' : isRental ? 'RentalService' : 'TouristGuide',
    name: guide.name,
    description: guide.bio,
    image: guide.photoUrl && !photoIsUpload ? guide.photoUrl : undefined,
    address: { '@type': 'PostalAddress', addressLocality: guide.location },
    aggregateRating: guide.reviewCount
      ? { '@type': 'AggregateRating', ratingValue: guide.rating, reviewCount: guide.reviewCount }
      : undefined,
  };

  const stats = [
    { show: guide.reviewCount > 0, value: Number(guide.rating || 0).toFixed(1), icon: '⭐', label: `${guide.reviewCount} ${t('guides.reviews')}` },
    { show: guide.reviewCount > 0, value: guide.reviewCount, icon: '💬', label: t('guides.reviews') },
    { show: guide.experienceYears > 0, value: `${guide.experienceYears}${t('guides.yearsShort')}`, icon: '🧭', label: t('guides.experienceLabel') },
    { show: (guide.languages || []).length > 0, value: (guide.languages || []).length, icon: '🌐', label: t('guides.languages') },
  ].filter((s) => s.show);

  return (
    <>
      <SEOHead
        title={guide.name}
        description={`${guide.specialization} in ${guide.location} — on Travistan.`}
        path={`/guides/${guide.slug}`}
        image={guide.photoUrl}
      />
      <JsonLd data={jsonLd} />

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 bg-karakoram overflow-hidden rounded-b-[2.5rem]">
          <div className="w-full h-full bg-gradient-to-br from-karakoram via-karakoram-light to-mountain" />
          <ContourWatermark className="h-64 opacity-[0.06] text-white/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <Link
            to="/guides"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-6 text-sm font-medium"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t('guides.backToGuides')}
          </Link>
          <div className={`grid gap-8 ${guide.photoUrl ? 'lg:grid-cols-2 items-center' : 'max-w-3xl'}`}>
            {/* Photo — fills the remaining space without being cropped into a strip */}
            {guide.photoUrl && (
              <div className="relative mx-auto w-full max-w-xs sm:max-w-sm">
                <div className="absolute -inset-3 rounded-[2rem] bg-white/10 blur-2xl" />
                <img
                  src={guide.photoUrl}
                  srcSet={guide.photoSrcSet || undefined}
                  sizes="(min-width: 640px) 384px, 320px"
                  alt={guide.name}
                  decoding="async"
                  className={`relative w-full aspect-square rounded-[1.75rem] border-4 border-white/20 shadow-card ${
                    photoIsUpload ? 'object-contain bg-white' : 'object-cover'
                  }`}
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            )}

            {/* Identity */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Badge className="bg-white/15 text-white border-white/30 backdrop-blur-sm text-sm px-3 py-1">
                  {isAgency ? '🏔️ ' + t('guides.types.agency') : isRental ? '🚙 ' + t('guides.types.rental') : '🧭 ' + t('guides.types.guide')}
                </Badge>
                {guide.featured && (
                  <Badge className="bg-golden-strong text-white border-golden-strong">★ {t('guides.featuredBadge')}</Badge>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold text-white drop-shadow-sm mb-3">{guide.name}</h1>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/90 mb-5">
                <span className="inline-flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-golden-strong" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
{titleCase(guide.location)}
                </span>
                {guide.specialization && (
                  <span className="inline-flex items-center gap-1.5 text-sm sm:text-base">
                    <span className="w-1.5 h-1.5 rounded-full bg-golden" /> {guide.specialization}
                  </span>
                )}
              </div>

              {/* Stats bar */}
              {stats.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {stats.map((s, i) => (
                    <div key={i} className="rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md px-4 py-3">
                      <div className="text-xl sm:text-2xl font-bold text-white">
                        {s.icon} {s.value}
                      </div>
                      <div className="text-xs text-white/75 mt-0.5">{s.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left column: info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Bio */}
            <Card className="p-6 relative overflow-hidden">
              <ContourWatermark />
              <div className="relative">
                <h2 className="text-lg font-bold text-karakoram mb-2">{t('guides.bio')}</h2>
                {guide.bio ? (
                  <p className="text-gray-600 leading-relaxed">
                    <span className="text-3xl leading-none text-karakoram/20 align-middle mr-1">“</span>
                    {guide.bio}
                  </p>
                ) : (
                  <p className="text-gray-500 italic">{t('guides.noBio')}</p>
                )}
              </div>
            </Card>

            {/* Services */}
            {(guide.services || []).length > 0 && (
              <Card className="p-6">
                <h2 className="text-lg font-bold text-karakoram mb-3">{t('guides.services')}</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {guide.services.map((service) => (
                    <ServiceTile key={service} label={service} />
                  ))}
                </div>
              </Card>
            )}

            {/* Languages */}
            {(guide.languages || []).length > 0 && (
              <Card className="p-6">
                <h2 className="text-lg font-bold text-karakoram mb-3">🌐 {t('guides.languages')}</h2>
                <div className="flex flex-wrap gap-2">
                  {(guide.languages || []).map((lang) => (
                    <span key={lang} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-karakoram/5 text-karakoram/90 text-sm rounded-lg border border-karakoram/10">
                      <span className="w-1.5 h-1.5 rounded-full bg-golden" /> {lang}
                    </span>
                  ))}
                </div>
              </Card>
            )}

            {/* Reviews */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <h2 className="text-lg font-bold text-karakoram">
                  {t('guides.reviews')} ({reviews.length})
                </h2>
                {reviews.length > 0 && (
                  <div className="flex items-center gap-2">
                    <StarRating rating={guide.rating} />
                    <span className="text-sm text-gray-500 font-medium">
                      {Number(guide.rating || 0).toFixed(1)}
                    </span>
                  </div>
                )}
              </div>
              {reviews.length === 0 ? (
                <p className="text-sm text-gray-500">{t('guides.noReviewsYet')}</p>
              ) : (
                <ul className="space-y-4">
                  {reviews.map((review) => {
                    const initial = (review.author || '?').charAt(0).toUpperCase();
                    return (
                      <li key={review.id || `${review.author}-${review.createdAt}`} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                        <div className="flex items-center gap-3 mb-1">
                          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-karakoram/10 text-karakoram font-bold shrink-0">
                            {initial}
                          </span>
                          <div>
                            <div className="font-semibold text-karakoram text-sm">{review.author}</div>
                            <div className="text-xs text-gray-500">
                              {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : ''}
                            </div>
                          </div>
                        </div>
                        <StarRating rating={review.rating} size="w-3.5 h-3.5" />
                        <p className="text-sm text-gray-600 mt-1">{review.text}</p>
                      </li>
                    );
                  })}
                </ul>
              )}
            </Card>

            {/* Leave a review */}
            <ReviewForm slug={guide.slug} />
          </div>

          {/* Right column: contact */}
          <div className="space-y-6">
            <div className="lg:sticky lg:top-24 space-y-4">
              <Card className="p-6 relative overflow-hidden">
                <ContourWatermark />
                <div className="relative">
                  <div className="flex items-end justify-between mb-1">
                    <p className="text-2xl font-bold text-karakoram">
                      {guide.pricePerConsultation > 0 ? (
                        <>
                          PKR {Number(guide.pricePerConsultation).toLocaleString()}
                          <span className="text-sm font-normal text-gray-500"> / {t('guides.perConsultation')}</span>
                        </>
                      ) : (
                        t('guides.priceOnRequest')
                      )}
                    </p>
                  </div>
                  {guide.availability && (
                    <p className="text-sm text-gray-500 mt-1">
                      🕒 {t('guides.availability')}: {guide.availability}
                    </p>
                  )}
                </div>
              </Card>

              <Card className="p-6 space-y-3">
                {getEffectiveButtons(guide).map((btn) => (
                  <Button
                    key={btn.id}
                    as="a"
                    href={btn.href}
                    onClick={() => btn.id === 'whatsapp' && trackWhatsAppClick(guide)}
                    {...(btn.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    variant={btn.color}
                    className="w-full"
                    size="lg"
                  >
                    <ButtonIcon name={btn.icon} /> {btn.label || t(btn.labelKey)}
                  </Button>
                ))}
              </Card>

              {guide.featured && (
                <Card className="p-4 text-center">
                  <Badge className="bg-golden-strong/10 text-golden-strong border-golden-strong/25">★ {t('guides.featuredBadge')}</Badge>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
