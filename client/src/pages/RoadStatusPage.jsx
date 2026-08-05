import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEOHead from '../components/seo/SEOHead';
import { useRoads, useRoadFilters } from '../hooks/useRoads';
import RoadCard from '../features/road-status/RoadCard';
import RoadFilters, { RoadSearch } from '../features/road-status/RoadFilters';
import { RoadCardSkeleton } from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import { staggerContainer } from '../lib/motion';

export default function RoadStatusPage() {
  const { t } = useTranslation();
  const { roads, loading, error } = useRoads();
  const {
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    regionFilter,
    setRegionFilter,
    filtered,
    regions,
  } = useRoadFilters(roads);

  return (
    <>
      <SEOHead title={t('roadStatus.title')} path="/road-status" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-karakoram mb-2">{t('roadStatus.title')}</h1>
          <p className="text-gray-500">{t('roadStatus.subtitle')}</p>
        </div>

        <div className="space-y-6 mb-8">
          <RoadSearch value={search} onChange={setSearch} />
          <RoadFilters
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            regionFilter={regionFilter}
            setRegionFilter={setRegionFilter}
            regions={regions}
          />
        </div>

        {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <RoadCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState message={t('roadStatus.noResults')} />
        ) : (
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            key={`${search}-${statusFilter}-${regionFilter}`}
          >
            {filtered.map((road) => (
              <RoadCard key={road.id || road.slug} road={road} />
            ))}
          </motion.div>
        )}
      </div>
    </>
  );
}
