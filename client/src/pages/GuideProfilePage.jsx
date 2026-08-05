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
import { useAuth } from '../hooks/useAuth';
import { api } from '../lib/api';
import { StarRating } from '../features/guides/GuideCard';
import GuideForm from '../features/admin/GuideForm';
import { whatsappUrl, bookingMessage, consultMessage } from '../lib/whatsapp';

function WhatsAppIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function PhoneIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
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
  const { guide, reviews, loading, error, reload } = useGuide(slug);
  const { isAuthenticated, token } = useAuth();
  const [editOpen, setEditOpen] = useState(false);
  const [editError, setEditError] = useState('');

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
    image: guide.photoUrl,
    address: { '@type': 'PostalAddress', addressLocality: guide.location },
    aggregateRating: guide.reviewCount
      ? { '@type': 'AggregateRating', ratingValue: guide.rating, reviewCount: guide.reviewCount }
      : undefined,
  };

  async function handleSave(payload) {
    setEditError('');
    try {
      await api.updateGuide(guide.id, payload, token);
      setEditOpen(false);
      await reload();
    } catch (err) {
      setEditError(err.message || t('common.error'));
      throw err;
    }
  }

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
                    {isAuthenticated && (
                      <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
                        ✎ {t('admin.edit')}
                      </Button>
                    )}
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
                <Button
                  as="a"
                  href={whatsappUrl(guide.whatsapp, bookingMessage(guide.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  className="w-full"
                  size="lg"
                >
                  <WhatsAppIcon /> {t('guides.bookOnWhatsApp')}
                </Button>

                <Button
                  as="a"
                  href={whatsappUrl(guide.whatsapp, consultMessage(guide.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="accent"
                  className="w-full"
                  size="lg"
                >
                  <WhatsAppIcon /> {t('guides.consultOnWhatsApp')}
                </Button>

                {guide.phone && (
                  <Button as="a" href={`tel:${guide.phone}`} variant="outline" className="w-full">
                    <PhoneIcon /> {t('guides.call')}
                  </Button>
                )}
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

      <GuideForm
        isOpen={editOpen}
        onClose={() => setEditOpen(false)}
        guide={guide}
        onSave={handleSave}
      />
    </>
  );
}
