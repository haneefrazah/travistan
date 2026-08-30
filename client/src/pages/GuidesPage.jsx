import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SEOHead from '../components/seo/SEOHead';
import { useGuides, useGuideFilters } from '../hooks/useGuides';
import GuideFilters from '../features/guides/GuideFilters';
import { ProviderGrid } from '../features/guides/ProviderCard';
import { GuideCardSkeleton } from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import { staggerContainer } from '../lib/motion';

export default function GuidesPage() {
  const { t } = useTranslation();
  const { guides, loading, error } = useGuides();
  const filters = useGuideFilters(guides);

  return (
    <>
      <SEOHead title={t('guides.title')} path="/guides" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-karakoram mb-2">{t('guides.title')}</h1>
          <p className="text-gray-500">{t('guides.subtitle')}</p>
        </div>

        <div className="mb-8">
          <GuideFilters {...filters} />
        </div>

        {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <GuideCardSkeleton key={i} />
            ))}
          </div>
        ) : filters.filtered.length === 0 ? (
          <EmptyState message={t('guides.noResults')} />
        ) : (
          <motion.div variants={staggerContainer} initial="hidden" animate="visible">
            <ProviderGrid guides={filters.filtered} />
          </motion.div>
        )}
      </div>
    </>
  );
}
