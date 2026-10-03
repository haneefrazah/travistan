import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import PageTransition from './components/layout/PageTransition';
import RouteLoader from './components/immersive/RouteLoader';
import { PageSkeleton } from './components/ui/Skeleton';
import ProtectedRoute from './features/auth/ProtectedRoute';
import AdminLayout from './features/admin/AdminLayout';
import { usePageTracking } from './hooks/usePageTracking';
import HomePage from './pages/HomePage';

const RoadStatusPage = lazy(() => import('./pages/RoadStatusPage'));
const GuidesPage = lazy(() => import('./pages/GuidesPage'));
const GuideProfilePage = lazy(() => import('./pages/GuideProfilePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const AdminRoadsPage = lazy(() => import('./pages/AdminRoadsPage'));
const AdminGuidesPage = lazy(() => import('./pages/AdminGuidesPage'));
const AdminReviewsPage = lazy(() => import('./pages/AdminReviewsPage'));
const AdminMessagesPage = lazy(() => import('./pages/AdminMessagesPage'));
const AdminLeadsPage = lazy(() => import('./pages/AdminLeadsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function SuspenseWrap({ children }) {
  return <Suspense fallback={<PageSkeleton />}>{children}</Suspense>;
}

function Transitioned({ children }) {
  return (
    <SuspenseWrap>
      <PageTransition>{children}</PageTransition>
    </SuspenseWrap>
  );
}

export default function App() {
  const location = useLocation();
  usePageTracking();

  return (
    <Routes location={location} key={location.pathname}>
      <Route element={<MainLayout />}>
        <Route index element={<PageTransition><RouteLoader /><HomePage /></PageTransition>} />
        <Route path="road-status" element={<Transitioned><RoadStatusPage /></Transitioned>} />
        <Route path="guides" element={<Transitioned><GuidesPage /></Transitioned>} />
        <Route path="guides/:slug" element={<Transitioned><GuideProfilePage /></Transitioned>} />
        <Route path="about" element={<Transitioned><AboutPage /></Transitioned>} />
        <Route path="contact" element={<Transitioned><ContactPage /></Transitioned>} />
        <Route path="login" element={<Transitioned><LoginPage /></Transitioned>} />
        <Route path="privacy" element={<Transitioned><LegalPage kind="privacy" /></Transitioned>} />
        <Route path="terms" element={<Transitioned><LegalPage kind="terms" /></Transitioned>} />
        <Route path="*" element={<Transitioned><NotFoundPage /></Transitioned>} />
      </Route>

      <Route
        path="admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<SuspenseWrap><AdminDashboardPage /></SuspenseWrap>} />
        <Route path="roads" element={<SuspenseWrap><AdminRoadsPage /></SuspenseWrap>} />
        <Route path="guides" element={<SuspenseWrap><AdminGuidesPage /></SuspenseWrap>} />
        <Route path="reviews" element={<SuspenseWrap><AdminReviewsPage /></SuspenseWrap>} />
        <Route path="messages" element={<SuspenseWrap><AdminMessagesPage /></SuspenseWrap>} />
        <Route path="leads" element={<SuspenseWrap><AdminLeadsPage /></SuspenseWrap>} />
      </Route>
    </Routes>
  );
}
