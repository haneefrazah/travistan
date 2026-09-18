import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import RoadCard from './RoadCard';
import { RoadCardSkeleton } from '../../components/ui/Skeleton';
import Button from '../../components/ui/Button';

export default function RoadStatusPreview({ roads, loading }) {
  const { t } = useTranslation();
  const preview = (roads || []).slice(0, 3);

  return (
    <section className="py-16 bg-gray-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-karakoram mb-1">
              {t('roadStatus.preview')}
            </h2>
            <p className="text-gray-500">{t('roadStatus.subtitle')}</p>
          </div>
          <Button as={Link} to="/road-status" variant="outline" size="sm">
            {t('hero.ctaRoad')}
          </Button>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <RoadCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {preview.map((road) => (
              <RoadCard key={road.id || road.slug} road={road} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
