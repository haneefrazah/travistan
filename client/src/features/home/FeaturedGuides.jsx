import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import GuideCard from '../guides/GuideCard';
import { GuideCardSkeleton } from '../../components/ui/Skeleton';
import Button from '../../components/ui/Button';

export default function FeaturedGuides({ guides, loading }) {
  const { t } = useTranslation();
  const featured = (guides || []).filter((g) => g.featured).slice(0, 4);

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-karakoram mb-1">
              {t('guides.featured')}
            </h2>
            <p className="text-gray-500">{t('guides.subtitle')}</p>
          </div>
          <Button as={Link} to="/guides" variant="outline" size="sm">
            {t('guides.title')}
          </Button>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <GuideCardSkeleton key={i} compact />
            ))}
          </div>
        ) : featured.length === 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(guides || []).slice(0, 4).map((guide) => (
              <GuideCard key={guide.id || guide.slug} guide={guide} compact />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((guide) => (
              <GuideCard key={guide.id || guide.slug} guide={guide} compact />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
