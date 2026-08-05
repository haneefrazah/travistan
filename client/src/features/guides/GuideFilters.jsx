import { useTranslation } from 'react-i18next';

const selectClass =
  'px-4 py-2 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-karakoram/30';

export default function GuideFilters({
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  locationFilter,
  setLocationFilter,
  languageFilter,
  setLanguageFilter,
  locations,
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
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className={selectClass}>
          <option value="all">{t('guides.types.all')}</option>
          <option value="guide">{t('guides.types.guide')}</option>
          <option value="agency">{t('guides.types.agency')}</option>
        </select>

        <select value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)} className={selectClass}>
          <option value="all">
            {t('guides.filterLocation')}: {t('guides.types.all')}
          </option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        <select value={languageFilter} onChange={(e) => setLanguageFilter(e.target.value)} className={selectClass}>
          <option value="all">
            {t('guides.filterLanguage')}: {t('guides.types.all')}
          </option>
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
