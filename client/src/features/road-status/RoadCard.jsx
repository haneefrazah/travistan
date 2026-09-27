import { useTranslation } from 'react-i18next';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { ROAD_STATUS, resolveRoadStatus } from '../../lib/constants';

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

function formatDateOnly(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  } catch {
    return '';
  }
}

export default function RoadCard({ road, revealDelay }) {
  const { t } = useTranslation();
  const statusKey = resolveRoadStatus(road);
  const status = ROAD_STATUS[statusKey];

  return (
    <div data-reveal={revealDelay ? '' : undefined} style={revealDelay ? { transitionDelay: revealDelay } : undefined} className="h-full">
      <Card hover className="p-6 h-full flex flex-col">
        <div className="flex items-center flex-wrap gap-x-2 gap-y-1 mb-3">
          <h3 className="text-lg font-bold text-karakoram leading-snug">{road.name}</h3>
          <Badge className={`shrink-0 px-3 py-1 text-sm font-bold ${status.classes}`}>{t(`status.${statusKey}`)}</Badge>
        </div>

        <div className="text-xs text-gray-500 mb-4">
          {t('roadStatus.lastUpdated')}: {formatDate(road.lastUpdated)}
        </div>

        <div className="flex-1">
          {road.reason ? (
            <p className="text-sm text-gray-600 line-clamp-2">{road.reason}</p>
          ) : (
            <p className="text-sm text-gray-600">{t('roadStatus.noUpdate')}</p>
          )}
        </div>

        <div className="mt-4 space-y-2 pt-3 border-t border-gray-100">
          {road.estimatedReopening && (
            <p className="text-sm text-gray-500">
              <span className="font-medium">{t('roadStatus.reopening')}:</span>{' '}
              {formatDateOnly(road.estimatedReopening)}
            </p>
          )}
          {road.alternativeRoute && road.alternativeRoute !== 'N/A' && (
            <p className="text-sm text-gray-500">
              <span className="font-medium">{t('roadStatus.alternative')}:</span>{' '}
              {road.alternativeRoute}
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}
