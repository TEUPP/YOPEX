import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { AdminAuthProvider } from './contexts/AdminAuthContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/admin/ProtectedRoute';
import Home from './pages/Home';
import ServiceDetail from './pages/ServiceDetail';
import Contact from './pages/Contact';
import OfferteAanvragen from './pages/OfferteAanvragen';
import OverOns from './pages/OverOns';
import WaaromYOPEX from './pages/WaaromYOPEX';
import HoeWerkenWij from './pages/HoeWerkenWij';
import Vacatures from './pages/Vacatures';
import Analytics from './pages/Analytics';
import Privacybeleid from './pages/Privacybeleid';
import Uitschrijven from './pages/Uitschrijven';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import OfferteManagement from './pages/admin/OfferteManagement';
import VacancyManagement from './pages/admin/VacancyManagement';
import AnalyticsDashboard from './pages/admin/AnalyticsDashboard';
import SiteSettings from './pages/admin/SiteSettings';
import { analytics } from './lib/analytics';

function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    analytics.trackPageView(location.pathname, document.title);
  }, [location]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AdminAuthProvider>
          <AnalyticsTracker />
          <Routes>
            <Route path="/admin/login" element={<AdminLogin />} />

            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/offertes"
              element={
                <ProtectedRoute>
                  <OfferteManagement />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/vacancies"
              element={
                <ProtectedRoute requiredRole="content_editor">
                  <VacancyManagement />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/analytics"
              element={
                <ProtectedRoute>
                  <AnalyticsDashboard />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/settings"
              element={
                <ProtectedRoute requiredRole="content_editor">
                  <SiteSettings />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={
              <Layout>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/service/:serviceId" element={<ServiceDetail />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/offerte-aanvragen" element={<OfferteAanvragen />} />
                  <Route path="/over-ons" element={<OverOns />} />
                  <Route path="/waarom-yopex" element={<WaaromYOPEX />} />
                  <Route path="/hoe-werken-wij" element={<HoeWerkenWij />} />
                  <Route path="/vacatures" element={<Vacatures />} />
                  <Route path="/analytics" element={<Analytics />} />
                  <Route path="/privacybeleid" element={<Privacybeleid />} />
                  <Route path="/uitschrijven" element={<Uitschrijven />} />
                </Routes>
              </Layout>
            } />
          </Routes>
        </AdminAuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}

export default App;
