import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import SEOHead from '../components/seo/SEOHead';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Field, Input, Textarea } from '../components/ui/Fields';

export default function ContactPage() {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name} via Travistan`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:hello@travistan.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <>
      <SEOHead title={t('contact.title')} path="/contact" />
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-bold text-karakoram mb-2">{t('contact.title')}</h1>
        <p className="text-gray-500 mb-8">{t('contact.subtitle')}</p>

        <Card className="p-6">
          {sent ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-3">📧</div>
              <p className="text-gray-600">Your email client should have opened. Thanks for reaching out!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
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
              <Button type="submit">{t('contact.send')}</Button>
            </form>
          )}
        </Card>
      </div>
    </>
  );
}
