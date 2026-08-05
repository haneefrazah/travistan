import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import { Field, Input, Select, Textarea } from '../../components/ui/Fields';
import { ROAD_STATUS_ORDER, REGIONS } from '../../lib/constants';

const emptyRoad = {
  name: '',
  status: 'open',
  weather: '',
  reason: '',
  estimatedReopening: '',
  alternativeRoute: '',
  region: 'Gilgit-Baltistan',
  order: 1,
};

function toFormData(road) {
  if (!road) return { ...emptyRoad };
  return {
    name: road.name || '',
    status: road.status || 'open',
    weather: road.weather || '',
    reason: road.reason || '',
    estimatedReopening: road.estimatedReopening ? road.estimatedReopening.slice(0, 10) : '',
    alternativeRoute: road.alternativeRoute || '',
    region: road.region || 'Gilgit-Baltistan',
    order: road.order ?? 1,
  };
}

export default function RoadForm({ isOpen, onClose, road, onSave }) {
  const { t } = useTranslation();
  const [form, setForm] = useState(toFormData(road));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setForm(toFormData(road));
      setError('');
    }
  }, [isOpen, road]);

  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Name is required');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const payload = { ...form };
      if (!payload.estimatedReopening) payload.estimatedReopening = null;
      if (!payload.alternativeRoute) payload.alternativeRoute = '';
      await onSave(payload);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={road ? t('admin.edit') : t('admin.addRoad')}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="Name">
          <Input required value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Karakoram Highway" />
        </Field>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label={t('roadStatus.filterStatus')}>
            <Select value={form.status} onChange={(e) => set('status', e.target.value)}>
              {ROAD_STATUS_ORDER.map((s) => (
                <option key={s} value={s}>
                  {t(`status.${s}`)}
                </option>
              ))}
            </Select>
          </Field>
          <Field label={t('roadStatus.filterRegion')}>
            <Select value={form.region} onChange={(e) => set('region', e.target.value)}>
              {REGIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </Field>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Weather">
            <Input value={form.weather} onChange={(e) => set('weather', e.target.value)} placeholder="Clear, 18°C" />
          </Field>
          <Field label={t('roadStatus.reopening')}>
            <Input
              type="date"
              value={form.estimatedReopening}
              onChange={(e) => set('estimatedReopening', e.target.value)}
            />
          </Field>
        </div>

        <Field label={t('roadStatus.reason')}>
          <Textarea rows={3} value={form.reason} onChange={(e) => set('reason', e.target.value)} placeholder="Reason for current status..." />
        </Field>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label={t('roadStatus.alternative')}>
            <Input value={form.alternativeRoute} onChange={(e) => set('alternativeRoute', e.target.value)} placeholder="Via Naran-Kaghan..." />
          </Field>
          <Field label="Order">
            <Input type="number" min={1} value={form.order} onChange={(e) => set('order', Number(e.target.value) || 0)} />
          </Field>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            {t('admin.cancel')}
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? t('common.loading') : t('admin.save')}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
