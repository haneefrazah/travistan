import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import { api } from '../../lib/api';
import Button from '../../components/ui/Button';

const navItems = [
  { to: '/admin', label: 'dashboard', end: true },
  { to: '/admin/roads', label: 'roads', end: false },
  { to: '/admin/guides', label: 'guides', end: false },
  { to: '/admin/reviews', label: 'reviews', end: false },
  { to: '/admin/messages', label: 'messages', end: false },
  { to: '/admin/leads', label: 'leads', end: false },
];

export default function AdminLayout() {
  const { t } = useTranslation();
  const { logout, token } = useAuth();
  const navigate = useNavigate();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    if (!token) return;
    api
      .getAnalytics(token)
      .then((data) => setUnread(data?.unreadMessages || 0))
      .catch(() => {});
  }, [token]);

  const handleLogout = async () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-60 bg-karakoram text-white flex flex-col fixed inset-y-0">
        <div className="flex items-center gap-2 px-5 py-5">
          <img
            src="/img/logo-128.png"
            alt="Travistan"
            className="w-8 h-8 object-contain"
          />
          <span className="text-lg font-bold">Travistan</span>
        </div>

        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive ? 'bg-white/15 text-white' : 'text-white/60 hover:text-white hover:bg-white/5'
                }`
              }
            >
              <span className="flex items-center justify-between">
                <span>{t(`admin.${item.label}`)}</span>
                {item.to === '/admin/messages' && unread > 0 && (
                  <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-golden-strong text-white text-[11px] font-bold">
                    {unread}
                  </span>
                )}
              </span>
            </NavLink>
          ))}
        </nav>

        <div className="p-3 space-y-2 border-t border-white/10">
          <Button as={Link} to="/" variant="ghost" size="sm" className="w-full text-white hover:bg-white/10">
            {t('admin.backToSite')}
          </Button>
          <Button onClick={handleLogout} variant="danger" size="sm" className="w-full">
            {t('nav.logout')}
          </Button>
        </div>
      </aside>

      <main className="flex-1 ml-60 p-6 sm:p-8 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}
