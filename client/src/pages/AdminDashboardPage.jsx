import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import SEOHead from '../components/seo/SEOHead';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Alert from '../components/ui/Alert';
import { Field, Input } from '../components/ui/Fields';
import { useAuth } from '../hooks/useAuth';
import { api } from '../lib/api';
import { Skeleton } from '../components/ui/Skeleton';
import { ROAD_STATUS } from '../lib/constants';

function StatCard({ label, value, accent = '' }) {
  return (
    <Card className="p-5">
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className={`text-3xl font-bold ${accent}`}>{value}</p>
    </Card>
  );
}

export default function AdminDashboardPage() {
  const { t } = useTranslation();
  const { token } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [pwMsg, setPwMsg] = useState({ type: '', text: '' });
  const [pwLoading, setPwLoading] = useState(false);

  useEffect(() => {
    api
      .getAnalytics(token)
      .then(setData)
      .catch((err) => setError(err.message));
  }, [token]);

  async function handlePasswordChange(e) {
    e.preventDefault();
    setPwMsg({ type: '', text: '' });
    if (pw.next.length < 8) {
      setPwMsg({ type: 'error', text: t('auth.passwordMinLength') });
      return;
    }
    if (pw.next !== pw.confirm) {
      setPwMsg({ type: 'error', text: t('auth.passwordMismatch') });
      return;
    }
    setPwLoading(true);
    try {
      await api.changePassword(pw.current, pw.next, token);
      setPwMsg({ type: 'success', text: t('auth.passwordChanged') });
      setPw({ current: '', next: '', confirm: '' });
    } catch (err) {
      setPwMsg({ type: 'error', text: err.message || t('auth.error') });
    } finally {
      setPwLoading(false);
    }
  }

  return (
    <>
      <SEOHead title={t('admin.dashboard')} path="/admin" />
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-karakoram">{t('admin.dashboard')}</h1>
        <p className="text-gray-500 text-sm">Travistan overview</p>
      </div>

      {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

      {!data ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatCard label={t('admin.totalRoads')} value={data.totalRoads} />
            <StatCard label={t('admin.openRoads')} value={data.openRoads} accent="text-mountain" />
            <StatCard label={t('admin.cautionRoads')} value={data.cautionRoads} accent="text-golden-strong" />
            <StatCard label={t('admin.closedRoads')} value={data.closedRoads} accent="text-red-600" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard label={t('admin.totalGuides')} value={data.totalGuides} />
            <StatCard label={t('admin.guidesCount')} value={data.guideCount} />
            <StatCard label={t('admin.agenciesCount')} value={data.agencyCount} />
            <StatCard label={t('admin.avgRating')} value={data.avgRating || '—'} accent="text-golden-strong" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <StatCard label={t('admin.leadsTotal')} value={data.totalLeads || 0} accent="text-mountain" />
            <StatCard label={t('admin.leadsThisWeek')} value={data.leadsThisWeek || 0} accent="text-golden-strong" />
          </div>

          <div className="mt-8">
            <h2 className="text-sm font-semibold text-gray-500 mb-3">Road status breakdown</h2>
            <div className="h-4 rounded-full bg-gray-100 overflow-hidden flex">
              {data.totalRoads > 0 &&
                ['open', 'caution', 'closed'].map((status) => {
                  const count = data[`${status}Roads`];
                  if (!count) return null;
                  const color =
                    status === 'open'
                      ? 'bg-mountain'
                      : status === 'caution'
                        ? 'bg-golden-strong'
                        : 'bg-red-500';
                  return (
                    <div
                      key={status}
                      className={`${color} h-full transition-all`}
                      style={{ width: `${(count / data.totalRoads) * 100}%` }}
                      title={`${t(`status.${status}`)}: ${count}`}
                    />
                  );
                })}
            </div>
            <div className="flex gap-4 mt-2 text-xs text-gray-500">
              {['open', 'caution', 'closed'].map((s) => (
                <span key={s} className="inline-flex items-center gap-1.5">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      s === 'open' ? 'bg-mountain' : s === 'caution' ? 'bg-golden-strong' : 'bg-red-500'
                    }`}
                  />
                  {t(`status.${s}`)} ({data[`${s}Roads`]})
                </span>
              ))}
            </div>
          </div>
        </>
      )}

      <div className="mt-10 max-w-xl">
        <Card className="p-6">
          <h2 className="text-lg font-bold text-karakoram mb-4">{t('auth.changePassword')}</h2>
          {pwMsg.text && <Alert type={pwMsg.type}>{pwMsg.text}</Alert>}
          <form onSubmit={handlePasswordChange} className="space-y-4 mt-4">
            <Field label={t('auth.currentPassword')}>
              <Input
                type="password"
                required
                autoComplete="current-password"
                value={pw.current}
                onChange={(e) => setPw({ ...pw, current: e.target.value })}
              />
            </Field>
            <Field label={t('auth.newPassword')}>
              <Input
                type="password"
                required
                autoComplete="new-password"
                value={pw.next}
                onChange={(e) => setPw({ ...pw, next: e.target.value })}
              />
            </Field>
            <Field label={t('auth.confirmPassword')}>
              <Input
                type="password"
                required
                autoComplete="new-password"
                value={pw.confirm}
                onChange={(e) => setPw({ ...pw, confirm: e.target.value })}
              />
            </Field>
            <Button type="submit" disabled={pwLoading}>
              {pwLoading ? t('common.saving') : t('auth.changePassword')}
            </Button>
          </form>
        </Card>
      </div>
    </>
  );
}
