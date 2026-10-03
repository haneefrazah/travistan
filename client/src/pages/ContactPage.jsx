import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import SEOHead from '../components/seo/SEOHead';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';
import { Field, Input, Textarea } from '../components/ui/Fields';
import { api } from '../lib/api';
import PageHero from '../components/immersive/PageHero';

export default function ContactPage() {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSending(true);
    try {
      await api.submitContact(form);
      setSent(true);
    } catch (err) {
      setError(err.message || t('common.error'));
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <SEOHead title={t('contact.title')} path="/contact" />
      <PageHero eyebrow="Contact" title="Let's talk about the North." subtitle="Questions, partnerships or road notes — reach us here." />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

        <Card className="p-6">
          {sent ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-3">📨</div>
              <p className="text-gray-600">{t('contact.sent')}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && <Alert type="error">{error}</Alert>}
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label={t('contact.name')}>
                  <Input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </Field>
                <Field label={t('contact.email')}>
                  <Input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </Field>
              </div>
              <Field label={t('contact.message')}>
                <Textarea
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </Field>
              <Button type="submit" disabled={sending}>
                {sending ? t('common.saving') : t('contact.send')}
              </Button>
            </form>
          )}
        </Card>
      </div>
    </>
  );
}
