import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import SEOHead from '../components/seo/SEOHead';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';
import { Skeleton } from '../components/ui/Skeleton';
import { useAuth } from '../hooks/useAuth';
import { api } from '../lib/api';
import { StarRating } from '../features/guides/GuideCard';
import GuideForm from '../features/admin/GuideForm';

export default function AdminGuidesPage() {
  const { t } = useTranslation();
  const { token } = useAuth();
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const data = await api.getAllGuides(token);
      setGuides(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [token]);

  async function handleSave(payload) {
    if (editing?.id) {
      await api.updateGuide(editing.id, payload, token);
    } else {
      await api.createGuide(payload, token);
    }
    await load();
    setMessage(t('common.saved'));
  }

  async function handleDelete(guide) {
    if (!window.confirm(t('admin.confirmDelete'))) return;
    try {
      await api.deleteGuide(guide.id, token);
      await load();
      setMessage(t('common.deleted'));
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleActive(guide) {
    try {
      await api.updateGuide(guide.id, { active: !guide.active }, token);
      await load();
      setMessage(t('common.saved'));
    } catch (err) {
      setError(err.message);
    }
  }

  async function moveGuide(index, direction) {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= guides.length) return;
    const reordered = [...guides];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(newIndex, 0, moved);
    setGuides(reordered);
    try {
      await api.reorderGuides(reordered.map((g) => g.id || g._id), token);
    } catch (err) {
      setError(err.message);
      await load();
    }
  }

  function openAdd() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(guide) {
    setEditing(guide);
    setModalOpen(true);
  }

  return (
    <>
      <SEOHead title={t('admin.guides')} path="/admin/guides" />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-karakoram">{t('admin.guides')}</h1>
          <p className="text-gray-500 text-sm">Add, edit, verify, and manage listings</p>
        </div>
        <Button onClick={openAdd}>{t('admin.addGuide')}</Button>
      </div>

      {message && <Alert type="success">{message}</Alert>}
      {error && <Alert type="error">{error}</Alert>}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      ) : guides.length === 0 ? (
        <Card className="p-8 text-center text-gray-500">No listings yet. Add your first guide or agency.</Card>
      ) : (
        <div className="space-y-3">
          {guides.map((guide, index) => {
            const isAgency = guide.type === 'agency';
            const isRental = guide.type === 'rental';
            return (
              <Card key={guide.id || guide.slug} className="p-4 sm:p-5">
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col">
                      <Button
                        onClick={() => moveGuide(index, -1)}
                        variant="ghost"
                        size="sm"
                        disabled={index === 0}
                        className="h-6 w-6 p-0 text-gray-500 hover:text-karakoram disabled:opacity-30"
                      >
                        &#9650;
                      </Button>
                      <Button
                        onClick={() => moveGuide(index, 1)}
                        variant="ghost"
                        size="sm"
                        disabled={index === guides.length - 1}
                        className="h-6 w-6 p-0 text-gray-500 hover:text-karakoram disabled:opacity-30"
                      >
                        &#9660;
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    {guide.photoUrl ? (
                      <img src={guide.photoUrl} alt={guide.name} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                    ) : (
                      <div className="w-14 h-14 rounded-xl bg-karakoram/10 flex items-center justify-center text-2xl shrink-0">
                        {isAgency ? '🏔️' : isRental ? '🚙' : '🧭'}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-karakoram truncate">{guide.name}</h3>
                        <Badge className={isAgency ? 'bg-golden-strong/10 text-golden-strong border-golden-strong/25' : 'bg-mountain/10 text-mountain border-mountain/20'}>
                          {isAgency ? t('guides.types.agency') : isRental ? t('guides.types.rental') : t('guides.types.guide')}
                        </Badge>
                        {!guide.active && (
                          <Badge className="bg-gray-100 text-gray-500 border-gray-200">Inactive</Badge>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 truncate">{guide.location}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <StarRating rating={guide.rating} size="w-3 h-3" />
                        <span className="text-xs text-gray-500">{guide.rating || 0} ({guide.reviewCount || 0})</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Button onClick={() => openEdit(guide)} variant="outline" size="sm">
                      {t('admin.edit')}
                    </Button>
                    <Button onClick={() => toggleActive(guide)} variant={guide.active ? 'ghost' : 'secondary'} size="sm">
                      {guide.active ? 'Deactivate' : 'Activate'}
                    </Button>
                    <Button onClick={() => handleDelete(guide)} variant="danger" size="sm">
                      {t('admin.delete')}
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <GuideForm
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        guide={editing}
        onSave={handleSave}
      />
    </>
  );
}
