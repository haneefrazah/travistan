import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import { Field, Input, Select, Textarea } from '../../components/ui/Fields';

const emptyGuide = {
  name: '',
  type: 'guide',
  photoUrl: '',
  location: '',
  languages: '',
  experienceYears: 0,
  specialization: '',
  pricePerConsultation: 0,
  bio: '',
  services: '',
  availability: '',
  phone: '',
  whatsapp: '',
  featured: false,
  active: true,
};

function toFormData(guide) {
  if (!guide) return { ...emptyGuide };
  return {
    name: guide.name || '',
    type: guide.type || 'guide',
    photoUrl: guide.photoUrl || '',
    location: guide.location || '',
    languages: (guide.languages || []).join(', '),
    experienceYears: guide.experienceYears || 0,
    specialization: guide.specialization || '',
    pricePerConsultation: guide.pricePerConsultation || 0,
    bio: guide.bio || '',
    services: (guide.services || []).join(', '),
    availability: guide.availability || '',
    phone: guide.phone || '',
    whatsapp: guide.whatsapp || '',
    featured: !!guide.featured,
    active: guide.active !== false,
  };
}

const inputCls =
  'w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-karakoram/30 text-sm';
const labelCls = 'block text-sm font-medium text-gray-700 mb-1';

export default function GuideForm({ isOpen, onClose, guide, onSave }) {
  const { t } = useTranslation();
  const [form, setForm] = useState(toFormData(guide));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setForm(toFormData(guide));
      setError('');
    }
  }, [isOpen, guide]);

  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Name is required');
      return;
    }
    if (!form.whatsapp.trim()) {
      setError('WhatsApp number is required (digits only, e.g. 923001234567)');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        languages: form.languages
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        services: form.services
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        experienceYears: Number(form.experienceYears) || 0,
        pricePerConsultation: Number(form.pricePerConsultation) || 0,
      };
      await onSave(payload);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={guide ? t('admin.edit') : t('admin.addGuide')}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Name</label>
            <Input required value={form.name} onChange={(e) => set('name', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>{t('guides.filterType')}</label>
            <Select value={form.type} onChange={(e) => set('type', e.target.value)} className={inputCls}>
              <option value="guide">{t('guides.types.guide')}</option>
              <option value="agency">{t('guides.types.agency')}</option>
            </Select>
          </div>
        </div>

        <Field label="Location">
          <Input value={form.location} onChange={(e) => set('location', e.target.value)} placeholder="Hunza Valley" />
        </Field>

        <Field label="Photo URL">
          <Input value={form.photoUrl} onChange={(e) => set('photoUrl', e.target.value)} placeholder="https://..." />
        </Field>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className={labelCls}>Experience (years)</label>
            <Input type="number" min={0} value={form.experienceYears} onChange={(e) => set('experienceYears', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Price / consultation (PKR)</label>
            <Input type="number" min={0} value={form.pricePerConsultation} onChange={(e) => set('pricePerConsultation', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Languages</label>
            <Input value={form.languages} onChange={(e) => set('languages', e.target.value)} placeholder="English, Urdu" />
          </div>
        </div>

        <Field label="Specialization">
          <Input value={form.specialization} onChange={(e) => set('specialization', e.target.value)} />
        </Field>

        <Field label={t('guides.services')}>
          <Textarea rows={2} value={form.services} onChange={(e) => set('services', e.target.value)} placeholder="Comma separated, e.g. Trekking, Cultural tours" />
        </Field>

        <Field label={t('guides.bio')}>
          <Textarea rows={4} value={form.bio} onChange={(e) => set('bio', e.target.value)} />
        </Field>

        <Field label={t('guides.availability')}>
          <Input value={form.availability} onChange={(e) => set('availability', e.target.value)} placeholder="Available May–October" />
        </Field>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Phone">
            <Input value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="+92..." />
          </Field>
          <Field label="WhatsApp" hint="Digits only, no +. e.g. 923001234567">
            <Input required value={form.whatsapp} onChange={(e) => set('whatsapp', e.target.value)} placeholder="923001234567" />
          </Field>
        </div>

        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input type="checkbox" checked={form.featured} onChange={(e) => set('featured', e.target.checked)} className="w-4 h-4" />
            Featured
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input type="checkbox" checked={form.active} onChange={(e) => set('active', e.target.checked)} className="w-4 h-4" />
            Active (visible to tourists)
          </label>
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
