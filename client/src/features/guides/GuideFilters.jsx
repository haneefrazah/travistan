import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { ALL_LOCATIONS, REGION_PREFIX } from '../../lib/locations';

const NESTED_INDENT = '\u00a0\u00a0\u00a0';

const selectWrapClass =
  'relative flex-1 min-w-[140px]';
const selectClass =
  'w-full appearance-none rounded-xl border border-gray-200 bg-white py-2.5 pl-4 pr-10 text-sm text-gray-700 transition-colors hover:border-karakoram/40 focus:outline-none focus:ring-2 focus:ring-karakoram/30 focus:border-karakoram truncate';

function Chevron() {
  return (
    <svg
      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  );
}

export default function GuideFilters({
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  locationFilter,
  setLocationFilter,
  languageFilter,
  setLanguageFilter,
  locationOptions,
  languages,
}) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-4">
      <div className="relative max-w-md">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
        </svg>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t('guides.search')}
          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-karakoram/30 text-sm"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <div className={`${selectWrapClass} max-w-[180px]`}>
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className={selectClass} aria-label={t('guides.filterType')}>
            <option value="all">{t('guides.types.all')}</option>
            <option value="guide">{t('guides.types.guide')}</option>
            <option value="agency">{t('guides.types.agency')}</option>
            <option value="rental">{t('guides.types.rental')}</option>
          </select>
          <Chevron />
        </div>

        <div className={`${selectWrapClass} max-w-[240px]`}>
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className={selectClass}
            aria-label={t('guides.filterLocation')}
          >
            <option value={ALL_LOCATIONS}>
              {t('guides.filterLocation')}: {t('guides.types.all')}
            </option>
            {locationOptions.groups.map((group) => (
              <Fragment key={group.regionId}>
                <option value={`${REGION_PREFIX}${group.regionId}`}>
                  {t(`locations.regions.${group.regionId}`, group.regionId)} ({group.count})
                </option>
                {group.places.map((place) => (
                  <option key={place.value} value={place.value}>
                    {NESTED_INDENT}
                    {place.label} ({place.count})
                  </option>
                ))}
              </Fragment>
            ))}
            {locationOptions.ungrouped.map((place) => (
              <option key={place.value} value={place.value}>
                {place.label} ({place.count})
              </option>
            ))}
          </select>
          <Chevron />
        </div>

        <div className={`${selectWrapClass} max-w-[220px]`}>
          <select value={languageFilter} onChange={(e) => setLanguageFilter(e.target.value)} className={selectClass} aria-label={t('guides.filterLanguage')}>
            <option value="all">
              {t('guides.filterLanguage')}: {t('guides.types.all')}
            </option>
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
          <Chevron />
        </div>
      </div>
    </div>
  );
}
