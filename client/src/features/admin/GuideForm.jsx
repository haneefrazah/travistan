import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Modal from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import { Field, Input, Select, Textarea } from '../../components/ui/Fields';
import { BUTTON_ICON_OPTIONS } from '../../components/ui/ButtonIcons';
import { filesToDataUrls, fileToResizedDataUrl, estimateDataUrlBytes } from '../../lib/imageUpload';

const GALLERY_SIZE_LIMIT = 3.5 * 1024 * 1024;

function uid() {
  return `btn-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

const emptyButton = () => ({
  id: uid(),
  label: '',
  type: 'whatsapp',
  message: '',
  href: '',
  icon: 'whatsapp',
  color: 'whatsapp',
  enabled: true,
});

const BUTTON_TYPES = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'call', label: 'Call' },
  { value: 'custom', label: 'Custom link' },
];

const BUTTON_COLORS = [
  { value: 'whatsapp', label: 'WhatsApp green' },
  { value: 'accent', label: 'Gold' },
  { value: 'primary', label: 'Dark' },
  { value: 'secondary', label: 'Blue' },
  { value: 'outline', label: 'Outline' },
];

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
  gallery: [],
  phone: '',
  whatsapp: '',
  buttons: [],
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
    gallery: (guide.gallery || []).filter(Boolean),
    phone: guide.phone || '',
    whatsapp: guide.whatsapp || '',
    buttons: (guide.buttons || []).map((b) => ({
      id: b.id || uid(),
      label: b.label || '',
      type: b.type || 'whatsapp',
      message: b.message || '',
      href: b.href || '',
      icon: b.icon || 'whatsapp',
      color: b.color || 'whatsapp',
      enabled: b.enabled !== false,
    })),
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
  const [uploading, setUploading] = useState(false);
  const [repoPath, setRepoPath] = useState('');
  const photoInputRef = useRef(null);
  const galleryInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setForm(toFormData(guide));
      setError('');
    }
  }, [isOpen, guide]);

  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function setButton(id, patch) {
    setForm((prev) => ({
      ...prev,
      buttons: prev.buttons.map((b) => (b.id === id ? { ...b, ...patch } : b)),
    }));
  }

  function addButton() {
    setForm((prev) => ({ ...prev, buttons: [...prev.buttons, emptyButton()] }));
  }

  function removeButton(id) {
    setForm((prev) => ({ ...prev, buttons: prev.buttons.filter((b) => b.id !== id) }));
  }

  function moveButton(id, dir) {
    setForm((prev) => {
      const buttons = [...prev.buttons];
      const i = buttons.findIndex((b) => b.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= buttons.length) return prev;
      [buttons[i], buttons[j]] = [buttons[j], buttons[i]];
      return { ...prev, buttons };
    });
  }

  async function handlePhotoChange(e) {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await fileToResizedDataUrl(file, { maxDim: 1000, quality: 0.82 });
      set('photoUrl', dataUrl);
    } catch {
      setError('Could not read that image. Please try another file.');
    } finally {
      setUploading(false);
    }
  }

  async function handleGalleryFiles(files) {
    const fileList = Array.from(files || []);
    if (fileList.length === 0) return;
    setUploading(true);
    try {
      const converted = await filesToDataUrls(fileList);
      if (converted.length === 0) {
        setError('No valid image files were selected.');
        return;
      }
      setForm((prev) => ({
        ...prev,
        gallery: [...prev.gallery, ...converted.map((c) => c.dataUrl)],
      }));
      setError('');
    } finally {
      setUploading(false);
    }
  }

  function handleGalleryDrop(e) {
    e.preventDefault();
    handleGalleryFiles(e.dataTransfer && e.dataTransfer.files);
  }

  function addRepoPath() {
    const path = repoPath.trim();
    if (!path) return;
    setForm((prev) => ({ ...prev, gallery: [...prev.gallery, path] }));
    setRepoPath('');
  }

  function removeGalleryImage(url) {
    setForm((prev) => ({ ...prev, gallery: prev.gallery.filter((u) => u !== url) }));
  }

  const galleryBytes = form.gallery.reduce((sum, u) => sum + estimateDataUrlBytes(u), 0);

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
        buttons: form.buttons.map(({ id, ...rest }) => rest),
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

        <Field label="Photo">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => photoInputRef.current && photoInputRef.current.click()}
              disabled={uploading}
            >
              {uploading ? 'Processing…' : 'Upload from device'}
            </Button>
            {form.photoUrl && (
              <button
                type="button"
                onClick={() => set('photoUrl', '')}
                className="text-xs text-red-600 hover:underline"
              >
                Remove
              </button>
            )}
          </div>
          <input
            ref={photoInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePhotoChange}
          />
          {form.photoUrl && (
            <img
              src={form.photoUrl}
              alt="Profile preview"
              className="mt-2 w-28 h-28 rounded-2xl object-cover border border-gray-200"
            />
          )}
          <p className="text-xs text-gray-400 mt-1">Optional URL still works:</p>
          <Input value={form.photoUrl.startsWith('data:') ? '' : form.photoUrl} onChange={(e) => set('photoUrl', e.target.value)} placeholder="https://... or /uploads/guides/guide-name/photo.jpg" className="mt-1" />
        </Field>

        <div className="border border-gray-200 rounded-xl p-4 space-y-3">
          <label className="text-sm font-semibold text-gray-700">Gallery</label>
          <p className="text-xs text-gray-400">
            Photos shown in the gallery on this guide's profile. Two ways to add them:
          </p>
          <ul className="text-xs text-gray-400 list-disc pl-4 space-y-0.5">
            <li>
              <strong>Repo path</strong> (no MongoDB storage): drop files into{' '}
              <code className="bg-gray-100 px-1 rounded">client/public/uploads/guides/&lt;guide&gt;/</code> in VS Code, push to GitHub, then enter{' '}
              <code className="bg-gray-100 px-1 rounded">/uploads/guides/&lt;guide&gt;/photo.jpg</code> below.
            </li>
            <li>
              <strong>Device upload</strong>: compressed and stored with the guide in MongoDB.
            </li>
          </ul>
          <div className="flex gap-2">
            <Input
              value={repoPath}
              onChange={(e) => setRepoPath(e.target.value)}
              placeholder="/uploads/guides/guide-name/photo.jpg"
            />
            <Button type="button" variant="outline" size="sm" onClick={addRepoPath} className="shrink-0 self-start">
              Add
            </Button>
          </div>
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleGalleryDrop}
            className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center cursor-pointer hover:border-mountain/40 transition-colors"
            onClick={() => galleryInputRef.current && galleryInputRef.current.click()}
          >
            <input
              ref={galleryInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => {
                handleGalleryFiles(e.target.files);
                e.target.value = '';
              }}
            />
            <p className="text-sm text-gray-600">
              {uploading ? 'Processing images…' : 'Click to choose photos or drop them here'}
            </p>
            <p className="text-xs text-gray-400 mt-1">You can select multiple images at once</p>
          </div>
          {galleryBytes > GALLERY_SIZE_LIMIT && (
            <p className="text-xs text-red-600">
              Uploaded gallery is about {Math.round(galleryBytes / 1024 / 1024)}MB. Keep it under ~3.5MB so it saves reliably.
            </p>
          )}
          {form.gallery.length > 0 ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {form.gallery.map((url, i) => (
                <div key={`${url.slice(0, 24)}-${i}`} className="relative group rounded-lg overflow-hidden border border-gray-200">
                  <img src={url} alt={`Gallery ${i + 1}`} className="w-full h-20 object-cover" />
                  <button
                    type="button"
                    onClick={() => removeGalleryImage(url)}
                    aria-label={`Remove image ${i + 1}`}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-red-600 text-white text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-400 py-2">No gallery images yet.</p>
          )}
        </div>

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

        <div className="border border-gray-200 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-gray-700">Contact buttons</label>
            <Button type="button" variant="outline" size="sm" onClick={addButton}>
              + Add button
            </Button>
          </div>
          <p className="text-xs text-gray-400">
            Buttons shown on this guide's profile and card. Leave the list empty to use the default set.
          </p>

          {form.buttons.length === 0 ? (
            <p className="text-sm text-gray-400 py-2">No custom buttons — defaults will be shown.</p>
          ) : (
            form.buttons.map((b, i) => (
              <div key={b.id} className="border border-gray-100 rounded-lg p-3 space-y-3 bg-gray-50/50">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-gray-500">Button {i + 1}</span>
                  <div className="flex items-center gap-1">
                    <Button type="button" variant="ghost" size="sm" onClick={() => moveButton(b.id, -1)} disabled={i === 0}>
                      ↑
                    </Button>
                    <Button type="button" variant="ghost" size="sm" onClick={() => moveButton(b.id, 1)} disabled={i === form.buttons.length - 1}>
                      ↓
                    </Button>
                    <Button type="button" variant="danger" size="sm" onClick={() => removeButton(b.id)}>
                      ✕
                    </Button>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <Field label="Label">
                    <Input value={b.label} onChange={(e) => setButton(b.id, { label: e.target.value })} placeholder="e.g. Book on WhatsApp" />
                  </Field>
                  <Field label="Type">
                    <Select value={b.type} onChange={(e) => setButton(b.id, { type: e.target.value })}>
                      {BUTTON_TYPES.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </Select>
                  </Field>
                </div>

                {b.type === 'whatsapp' && (
                  <Field label="WhatsApp message" hint="Use {name} for the guide's name. Leave empty for a generic message.">
                    <Textarea rows={2} value={b.message} onChange={(e) => setButton(b.id, { message: e.target.value })} placeholder="Hi {name}, I found you on Travistan..." />
                  </Field>
                )}

                {b.type === 'custom' && (
                  <Field label="Link URL">
                    <Input value={b.href} onChange={(e) => setButton(b.id, { href: e.target.value })} placeholder="https://..." />
                  </Field>
                )}

                <div className="grid sm:grid-cols-3 gap-3">
                  <Field label="Icon">
                    <Select value={b.icon} onChange={(e) => setButton(b.id, { icon: e.target.value })}>
                      {BUTTON_ICON_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </Select>
                  </Field>
                  <Field label="Color">
                    <Select value={b.color} onChange={(e) => setButton(b.id, { color: e.target.value })}>
                      {BUTTON_COLORS.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </Select>
                  </Field>
                  <label className="flex items-center gap-2 text-sm text-gray-700 pt-6">
                    <input type="checkbox" checked={b.enabled} onChange={(e) => setButton(b.id, { enabled: e.target.checked })} className="w-4 h-4" />
                    Enabled
                  </label>
                </div>
              </div>
            ))
          )}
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
