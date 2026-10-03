import { useTranslation } from 'react-i18next';
import SEOHead from '../components/seo/SEOHead';
import { useGuides, useGuideFilters } from '../hooks/useGuides';
import GuideFilters from '../features/guides/GuideFilters';
import { ProviderGrid } from '../features/guides/ProviderCard';
import { GuideCardSkeleton } from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import PageHero from '../components/immersive/PageHero';

export default function GuidesPage() {
  const { t } = useTranslation();
  const { guides, loading, error } = useGuides();
  const filters = useGuideFilters(guides);

  return (
    <>
      <SEOHead title={t('guides.title')} path="/guides" />

      <PageHero eyebrow="The People" title="People who know the way." subtitle="Guides, agencies and local providers across Northern Pakistan." />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
          <ProviderGrid guides={filters.filtered} />
        )}
      </div>
    </>
  );
}
