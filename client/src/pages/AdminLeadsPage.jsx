import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SEOHead from '../components/seo/SEOHead';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Alert from '../components/ui/Alert';
import { Skeleton } from '../components/ui/Skeleton';
import { useAuth } from '../hooks/useAuth';
import { api } from '../lib/api';

function formatDate(value) {
  if (!value) return '—';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
}

export default function AdminLeadsPage() {
  const { t } = useTranslation();
  const { token } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getLeads(token)
      .then(setData)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [token]);

  const rows = data?.rows || [];
  const recent = data?.recent || [];
  const total = data?.total || 0;

  return (
    <>
      <SEOHead title={t('admin.leads')} path="/admin/leads" />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-karakoram">{t('admin.leads')}</h1>
          <p className="text-gray-500 text-sm">{t('admin.leadsSubtitle')}</p>
        </div>
        <Card className="px-5 py-3">
          <p className="text-xs text-gray-500">{t('admin.leadsTotal')}</p>
          <p className="text-2xl font-bold text-karakoram">{total}</p>
        </Card>
      </div>

      {error && <Alert type="error">{error}</Alert>}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-6 items-start">
          <Card className="p-5 lg:col-span-2 overflow-x-auto">
            <h2 className="text-lg font-bold text-karakoram mb-4">{t('admin.leadsTableTitle')}</h2>
            {rows.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-6">{t('admin.leadsEmpty')}</p>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase text-gray-500 border-b border-gray-100">
                    <th className="pb-3 pr-4 font-medium">{t('admin.leadsColumnGuide')}</th>
                    <th className="pb-3 pr-4 font-medium">{t('admin.leadsColumnLast')}</th>
                    <th className="pb-3 text-right font-medium">{t('admin.leadsColumnCount')}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row._id} className="border-b border-gray-50 last:border-0">
                      <td className="py-3 pr-4">
                        <Link
                          to={`/guides/${row._id}`}
                          className="font-semibold text-karakoram hover:underline"
                        >
                          {row.guideName || row._id}
                        </Link>
                      </td>
                      <td className="py-3 pr-4 text-gray-500">{formatDate(row.lastAt)}</td>
                      <td className="py-3 text-right">
                        <Badge className="bg-mountain/10 text-mountain border-mountain/20">
                          {row.count}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Card>

          <Card className="p-5">
            <h2 className="text-lg font-bold text-karakoram mb-4">{t('admin.leadsRecent')}</h2>
            {recent.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-6">{t('admin.leadsRecentEmpty')}</p>
            ) : (
              <ul className="space-y-3">
                {recent.map((item, index) => (
                  <li
                    key={`${item.guideSlug}-${index}`}
                    className="flex items-center justify-between gap-3 text-sm"
                  >
                    <span className="text-gray-700 truncate">
                      {item.guideName || item.guideSlug}
                    </span>
                    <span className="text-xs text-gray-500 shrink-0">
                      {formatDate(item.createdAt)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      )}
    </>
  );
}
