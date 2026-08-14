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
                      star <= (hover || rating) ? 'text-golden' : 'text-gray-200'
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
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': isAgency ? 'TravelAgency' : 'TouristGuide',
    name: guide.name,
    description: guide.bio,
    image: guide.photoUrl && !guide.photoUrl.startsWith('data:') ? guide.photoUrl : undefined,
    address: { '@type': 'PostalAddress', addressLocality: guide.location },
    aggregateRating: guide.reviewCount
      ? { '@type': 'AggregateRating', ratingValue: guide.rating, reviewCount: guide.reviewCount }
      : undefined,
  };

  return (
    <>
      <SEOHead
        title={guide.name}
        description={`${guide.specialization} in ${guide.location} — verified on Travistan.`}
        path={`/guides/${guide.slug}`}
        image={guide.photoUrl}
      />
      <JsonLd data={jsonLd} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left column: info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <Card className="p-6">
              <div className="flex flex-col sm:flex-row gap-6">
                {guide.photoUrl ? (
                  <img
                    src={guide.photoUrl}
                    alt={guide.name}
                    className="w-28 h-28 rounded-2xl object-cover shrink-0"
                  />
                ) : (
                  <div className="w-28 h-28 rounded-2xl bg-karakoram/10 flex items-center justify-center text-5xl shrink-0">
                    {isAgency ? '🏔️' : '🧭'}
                  </div>
                )}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h1 className="text-2xl sm:text-3xl font-bold text-karakoram">{guide.name}</h1>
                    <Badge className="bg-mountain/10 text-mountain border-mountain/20">
                      {isAgency ? t('guides.verifiedAgency') : t('guides.verifiedGuide')}
                    </Badge>
                  </div>
                  <p className="text-gray-500 mb-2">{guide.location}</p>
                  {guide.reviewCount > 0 && (
                    <div className="flex items-center gap-2">
                      <StarRating rating={guide.rating} />
                      <span className="text-sm text-gray-500">
                        {guide.rating || 0} ({guide.reviewCount || 0} {t('guides.reviews')})
                      </span>
                    </div>
                  )}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {(guide.languages || []).map((lang) => (
                      <span key={lang} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-md">
                        {lang}
                      </span>
                    ))}
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    {guide.experienceYears} {t('guides.experience')}
                  </p>
                </div>
              </div>
            </Card>

            {/* Bio */}
            <Card className="p-6">
              <h2 className="text-lg font-bold text-karakoram mb-2">{t('guides.bio')}</h2>
              <p className="text-gray-600 leading-relaxed">{guide.bio}</p>
            </Card>

            {/* Services */}
            {(guide.services || []).length > 0 && (
              <Card className="p-6">
                <h2 className="text-lg font-bold text-karakoram mb-3">{t('guides.services')}</h2>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {guide.services.map((service) => (
                    <li key={service} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-mountain">✓</span> {service}
                    </li>
                  ))}
                </ul>
              </Card>
            )}

            {/* Gallery */}
            {(guide.gallery || []).length > 0 && (
              <Card className="p-6">
                <h2 className="text-lg font-bold text-karakoram mb-3">{t('guides.gallery')}</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {guide.gallery.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`${guide.name} ${i + 1}`}
                      loading="lazy"
                      className="w-full h-40 object-cover rounded-xl"
                    />
                  ))}
                </div>
              </Card>
            )}

            {/* Reviews */}
            <Card className="p-6">
              <h2 className="text-lg font-bold text-karakoram mb-4">
                {t('guides.reviews')} ({reviews.length})
              </h2>
              {reviews.length === 0 ? (
                <p className="text-sm text-gray-500">{t('guides.noReviewsYet')}</p>
              ) : (
                <ul className="space-y-4">
                  {reviews.map((review) => (
                    <li key={review.id || `${review.author}-${review.createdAt}`} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-karakoram text-sm">{review.author}</span>
                        <span className="text-xs text-gray-400">
                          {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : ''}
                        </span>
                      </div>
                      <StarRating rating={review.rating} size="w-3.5 h-3.5" />
                      <p className="text-sm text-gray-600 mt-1">{review.text}</p>
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            {/* Leave a review */}
            <ReviewForm slug={guide.slug} />
          </div>

          {/* Right column: contact */}
          <div className="space-y-6">
            <div className="lg:sticky lg:top-24 space-y-4">
              <Card className="p-6">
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
                {guide.availability && (
                  <p className="text-sm text-gray-500 mt-1">{t('guides.availability')}: {guide.availability}</p>
                )}
              </Card>

              <Card className="p-6 space-y-3">
                {getEffectiveButtons(guide).map((btn) => (
                  <Button
                    key={btn.id}
                    as="a"
                    href={btn.href}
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
                  <Badge className="bg-golden/15 text-golden border-golden/30">★ Featured</Badge>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
