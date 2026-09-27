import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import SEOHead from '../components/seo/SEOHead';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';
import { Skeleton } from '../components/ui/Skeleton';
import { useAuth } from '../hooks/useAuth';
import { api } from '../lib/api';
import { StarRating } from '../features/guides/GuideCard';

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export default function AdminReviewsPage() {
  const { t } = useTranslation();
  const { token } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const data = await api.getReviews(token);
      setReviews(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [token]);

  async function handleApprove(review) {
    try {
      await api.approveReview(review.id, token);
      await load();
      setMessage(t('common.saved'));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(review) {
    if (!window.confirm(t('admin.confirmDelete'))) return;
    try {
      await api.deleteReview(review.id, token);
      await load();
      setMessage(t('common.deleted'));
    } catch (err) {
      setError(err.message);
    }
  }

  const pending = reviews.filter((r) => !r.approved);
  const approved = reviews.filter((r) => r.approved);

  return (
    <>
      <SEOHead title={t('admin.reviews')} path="/admin/reviews" />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-karakoram">{t('admin.reviews')}</h1>
          <p className="text-gray-500 text-sm">
            {pending.length > 0
              ? `${pending.length} ${t('admin.reviewsPending')}`
              : t('admin.reviewsAllReviewed')}
          </p>
        </div>
      </div>

      {message && <Alert type="success">{message}</Alert>}
      {error && <Alert type="error">{error}</Alert>}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <Card className="p-8 text-center text-gray-500">{t('admin.reviewsNone')}</Card>
      ) : (
        <div className="space-y-3">
          {reviews.map((review) => (
            <Card key={review.id} className="p-4 sm:p-5">
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-semibold text-karakoram">{review.author}</span>
                    <Badge className="bg-gray-100 text-gray-600 border-gray-200">
                      {review.guideName || review.guideId}
                    </Badge>
                    {review.approved ? (
                      <Badge className="bg-mountain/10 text-mountain border-mountain/20">
                        {t('admin.reviewsApproved')}
                      </Badge>
                    ) : (
                      <Badge className="bg-golden-strong/10 text-golden-strong border-golden-strong/25">
                        {t('admin.reviewsPendingBadge')}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <StarRating rating={review.rating} size="w-3.5 h-3.5" />
                    <span className="text-xs text-gray-500">{formatDate(review.createdAt)}</span>
                  </div>
                  <p className="text-sm text-gray-600">{review.text}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {!review.approved && (
                    <Button onClick={() => handleApprove(review)} variant="secondary" size="sm">
                      {t('admin.reviewsApprove')}
                    </Button>
                  )}
                  <Button onClick={() => handleDelete(review)} variant="danger" size="sm">
                    {t('admin.delete')}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
