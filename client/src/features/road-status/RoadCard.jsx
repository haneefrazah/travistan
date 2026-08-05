import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { ROAD_STATUS } from '../../lib/constants';
import { fadeInUp } from '../../lib/motion';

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

export default function RoadCard({ road }) {
  const { t } = useTranslation();
  const status = ROAD_STATUS[road.status] || ROAD_STATUS.caution;

  return (
    <motion.div variants={fadeInUp}>
      <Card hover className="p-6 h-full flex flex-col">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-lg font-bold text-karakoram leading-snug">{road.name}</h3>
          <Badge className={`shrink-0 ${status.classes}`}>{t(`status.${road.status}`)}</Badge>
        </div>

        <div className="text-xs text-gray-400 mb-4">
          {t('roadStatus.lastUpdated')}: {formatDate(road.lastUpdated)}
        </div>

        {road.weather && (
          <p className="text-sm text-gray-600 mb-2">
            <span className="font-medium">{t('roadStatus.weather')}:</span> {road.weather}
          </p>
        )}

        {road.reason && <p className="text-sm text-gray-600 mb-4">{road.reason}</p>}

        <div className="mt-auto space-y-2 pt-3 border-t border-gray-100">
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
    </motion.div>
  );
}
