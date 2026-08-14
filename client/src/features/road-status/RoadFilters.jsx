import { useTranslation } from 'react-i18next';
import { ROAD_STATUS_ORDER } from '../../lib/constants';

const chipBase =
  'px-4 py-2 rounded-full text-sm font-medium transition-colors border focus:outline-none focus:ring-2 focus:ring-karakoram/30';

export function RoadSearch({ value, onChange }) {
  const { t } = useTranslation();
  return (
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
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={t('roadStatus.search')}
        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-karakoram/30 text-sm"
      />
    </div>
  );
}

export default function RoadFilters({ statusFilter, setStatusFilter, regionFilter, setRegionFilter, regions = [] }) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setStatusFilter('all')}
          className={`${chipBase} ${
            statusFilter === 'all'
              ? 'bg-karakoram text-white border-karakoram'
              : 'bg-white text-gray-600 border-gray-200 hover:border-karakoram'
          }`}
        >
          {t('roadStatus.all')}
        </button>
        {ROAD_STATUS_ORDER.map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`${chipBase} ${
              statusFilter === status
                ? 'bg-karakoram text-white border-karakoram'
                : 'bg-white text-gray-600 border-gray-200 hover:border-karakoram'
            }`}
          >
            {t(`status.${status}`)}
          </button>
        ))}
      </div>

      <select
        value={regionFilter}
        onChange={(e) => setRegionFilter(e.target.value)}
        className="px-4 py-2 border border-gray-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-karakoram/30"
      >
        <option value="all">{t('roadStatus.filterRegion')}: {t('roadStatus.all')}</option>
        {regions.map((region) => (
          <option key={region} value={region}>
            {region}
          </option>
        ))}
      </select>
    </div>
  );
}
