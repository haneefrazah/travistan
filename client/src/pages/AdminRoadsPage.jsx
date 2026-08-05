import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import SEOHead from '../components/seo/SEOHead';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';
import { Skeleton } from '../components/ui/Skeleton';
import { useAuth } from '../hooks/useAuth';
import { api } from '../lib/api';
import { useRoads } from '../hooks/useRoads';
import { ROAD_STATUS, ROAD_STATUS_ORDER } from '../lib/constants';
import RoadForm from '../features/admin/RoadForm';

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

export default function AdminRoadsPage() {
  const { t } = useTranslation();
  const { token } = useAuth();
  const { roads, loading, reload } = useRoads();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function handleSave(payload) {
    setMessage('');
    setError('');
    if (editing?.id) {
      await api.updateRoad(editing.id, payload, token);
    } else {
      await api.createRoad(payload, token);
    }
    await reload();
    setMessage(t('common.saved'));
  }

  async function handleStatusChange(road, status) {
    setError('');
    try {
      await api.updateRoad(road.id, { status }, token);
      await reload();
      setMessage(t('common.saved'));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(road) {
    if (!window.confirm(t('admin.confirmDelete'))) return;
    try {
      await api.deleteRoad(road.id, token);
      await reload();
      setMessage(t('common.deleted'));
    } catch (err) {
      setError(err.message);
    }
  }

  function openAdd() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(road) {
    setEditing(road);
    setModalOpen(true);
  }

  return (
    <>
      <SEOHead title={t('admin.roads')} path="/admin/roads" />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-karakoram">{t('admin.roads')}</h1>
          <p className="text-gray-500 text-sm">Add, edit, or update road status</p>
        </div>
        <Button onClick={openAdd}>{t('admin.addRoad')}</Button>
      </div>

      {message && <Alert type="success">{message}</Alert>}
      {error && <Alert type="error">{error}</Alert>}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      ) : roads.length === 0 ? (
        <Card className="p-8 text-center text-gray-500">No roads yet. Add your first road.</Card>
      ) : (
        <div className="space-y-3">
          {roads.map((road) => {
            const status = ROAD_STATUS[road.status] || ROAD_STATUS.caution;
            return (
              <Card key={road.id || road.slug} className="p-4 sm:p-5">
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-karakoram truncate">{road.name}</h3>
                      <Badge className={`shrink-0 ${status.classes}`}>{t(`status.${road.status}`)}</Badge>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      {road.region} · {t('roadStatus.lastUpdated')}: {formatDate(road.lastUpdated)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-gray-500">{t('admin.quickStatus')}:</span>
                    <div className="flex gap-1">
                      {ROAD_STATUS_ORDER.map((s) => (
                        <button
                          key={s}
                          onClick={() => handleStatusChange(road, s)}
                          disabled={road.status === s}
                          className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors disabled:opacity-100 ${
                            road.status === s
                              ? `${ROAD_STATUS[s].classes} border-transparent`
                              : 'bg-white text-gray-500 border-gray-200 hover:border-karakoram'
                          }`}
                        >
                          {t(`status.${s}`)}
                        </button>
                      ))}
                    </div>
                    <Button onClick={() => openEdit(road)} variant="outline" size="sm">
                      {t('admin.edit')}
                    </Button>
                    <Button onClick={() => handleDelete(road)} variant="danger" size="sm">
                      {t('admin.delete')}
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <RoadForm
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        road={editing}
        onSave={handleSave}
      />
    </>
  );
}
