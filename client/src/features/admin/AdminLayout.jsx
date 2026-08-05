import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import Button from '../../components/ui/Button';

const navItems = [
  { to: '/admin', label: 'dashboard', end: true },
  { to: '/admin/roads', label: 'roads', end: false },
  { to: '/admin/guides', label: 'guides', end: false },
  { to: '/admin/reviews', label: 'reviews', end: false },
];

export default function AdminLayout() {
  const { t } = useTranslation();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="w-60 bg-karakoram text-white flex flex-col fixed inset-y-0">
        <div className="flex items-center gap-2 px-5 py-5">
          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
            <span className="text-white font-bold text-sm">T</span>
          </div>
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
              {t(`admin.${item.label}`)}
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
