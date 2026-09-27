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

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export default function AdminMessagesPage() {
  const { t } = useTranslation();
  const { token } = useAuth();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const data = await api.getMessages(token);
      setMessages(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [token]);

  async function handleRead(msg) {
    if (msg.read) return;
    try {
      await api.markMessageRead(msg.id, token);
      setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, read: true } : m)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleMarkAllRead() {
    try {
      await api.markAllMessagesRead(token);
      setMessages((prev) => prev.map((m) => ({ ...m, read: true })));
      setMessage(t('common.saved'));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(msg) {
    if (!window.confirm(t('admin.confirmDelete'))) return;
    try {
      await api.deleteMessage(msg.id, token);
      setMessages((prev) => prev.filter((m) => m.id !== msg.id));
      setMessage(t('common.deleted'));
    } catch (err) {
      setError(err.message);
    }
  }

  const unread = messages.filter((m) => !m.read).length;

  return (
    <>
      <SEOHead title={t('admin.messages')} path="/admin/messages" />
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-karakoram">{t('admin.messages')}</h1>
          <p className="text-gray-500 text-sm">
            {messages.length} · {unread > 0 ? `${unread} ${t('admin.messagesUnread')}` : t('admin.messagesAllRead')}
          </p>
        </div>
        {unread > 0 && (
          <Button onClick={handleMarkAllRead} variant="outline" size="sm">
            {t('admin.markAllRead')}
          </Button>
        )}
      </div>

      {message && <Alert type="success">{message}</Alert>}
      {error && <Alert type="error">{error}</Alert>}

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
      ) : messages.length === 0 ? (
        <Card className="p-8 text-center text-gray-500">{t('admin.messagesNone')}</Card>
      ) : (
        <div className="space-y-3">
          {messages.map((m) => (
            <Card
              key={m.id}
              className={`p-4 sm:p-5 transition-colors ${!m.read ? 'ring-1 ring-karakoram/15' : ''}`}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="font-semibold text-karakoram">{m.name}</span>
                    {!m.read && (
                      <Badge className="bg-golden-strong/10 text-golden-strong border-golden-strong/25">
                        {t('admin.messagesNewBadge')}
                      </Badge>
                    )}
                    <span className="text-xs text-gray-500">{formatDate(m.createdAt)}</span>
                  </div>
                  <a
                    href={`mailto:${m.email}`}
                    className="text-sm text-karakoram underline underline-offset-2 hover:text-karakoram-light"
                  >
                    {m.email}
                  </a>
                  <p className="text-sm text-gray-600 mt-2 whitespace-pre-line">{m.message}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Button as="a" href={`mailto:${m.email}`} variant="primary" size="sm">
                    {t('admin.replyViaEmail')}
                  </Button>
                  {!m.read && (
                    <Button onClick={() => handleRead(m)} variant="outline" size="sm">
                      {t('admin.markRead')}
                    </Button>
                  )}
                  <Button onClick={() => handleDelete(m)} variant="danger" size="sm">
                    {t('admin.delete')}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
}
