import { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import LiveChatWidget from './components/LiveChatWidget';
import BackToTop from './components/BackToTop';
import AppsPage from './pages/AppsPage';
import GamesPage from './pages/GamesPage';
import KidsPage from './pages/KidsPage';
import HelpPage from './pages/HelpPage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import PrivacyPage from './pages/PrivacyPage';
import AboutPage from './pages/AboutPage';
import CareersPage from './pages/CareersPage';
import BlogPage from './pages/BlogPage';
import PressPage from './pages/PressPage';
import TestimonialsPage from './pages/TestimonialsPage';
import FeaturesPage from './pages/FeaturesPage';
import PricingPage from './pages/PricingPage';
import NewsPage from './pages/NewsPage';
import PartnersPage from './pages/PartnersPage';
import StandardsPage from './pages/StandardsPage';
import AppHubPoliciesPage from './pages/AppHubPoliciesPage';
import AppReviewChecklistPage from './pages/AppReviewChecklistPage';
import AppApprovalChecklistPage from './pages/AppApprovalChecklistPage';
import DeveloperGuidelinesPage from './pages/DeveloperGuidelinesPage';
import PaymentPage from './pages/PaymentPage';
import DashboardLayout from './components/Layout for admin/DashboardLayout';
import AdminOverview from './pages/admin/Overview';
import AdminApps from './pages/admin/Apps';
import AdminUsers from './pages/admin/Users';
import AdminDevelopers from './pages/admin/Developers';
import AdminCategories from './pages/admin/Categories';
import AdminAnalytics from './pages/admin/Analytics';
import AdminStorage from './pages/admin/Storage';
import AdminProfile from './pages/admin/Profile';
import AdminSecurity from './pages/admin/Security';
import DeveloperLayout from './components/Layout for developer/Dashboard';
import { DashboardLayout as UserDashboardLayout } from './components/Layout for user/DashboardLayout';
import UserDashboard from './pages/user/Dashboard';
import UserProfile from './pages/user/Profile';
import UserActivity from './pages/user/Activity';
import UserSecurity from './pages/user/Security';
import VerifyEmailPage from './pages/VerifyEmailPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import { useAuth } from './contexts/useAuth';
import { type App } from './data/apps';

type Platform = 'All' | 'Windows' | 'macOS' | 'Android' | 'iOS' | 'Linux';
type NavSection = 'APPS' | 'GAMES' | 'KIDS' | 'PROFILE';

function App() {
  const navigate = useNavigate();
  const { isLoggedIn, logout, user } = useAuth();
  const [showLogin, setShowLogin] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPlatform, setSelectedPlatform] = useState<Platform>('All');
  const [activeSection, setActiveSection] = useState<NavSection>('APPS');
  const [installedApps, setInstalledApps] = useState<App[]>([]);

  const handleLogout = async () => {
    await logout();
    setShowUserDropdown(false);
    navigate('/');
  };

  const handleUserIconClick = () => {
    if (isLoggedIn) {
      setShowUserDropdown(!showUserDropdown);
    } else {
      setShowLogin(true);
    }
  };

  const handleNavigation = (section: NavSection) => {
    setActiveSection(section);
    setSelectedCategory('All');
    if (section === 'APPS') {
      navigate('/');
    } else if (section === 'GAMES') {
      navigate('/games');
    } else if (section === 'KIDS') {
      navigate('/kids');
    } else if (section === 'PROFILE') {
      navigate('/profile');
    }
  };

  const handleAdminNavigation = (page: string) => {
    navigate(`/admin/${page}`);
  };

  const handleGetApp = (app: App) => {
    if (!installedApps.find(installed => installed.id === app.id)) {
      setInstalledApps(prev => [...prev, app]);
      alert(`${app.name} has been installed successfully!`);
    } else {
      alert(`${app.name} is already installed.`);
    }
  };

  const handleUninstall = (app: App) => {
    setInstalledApps(prev => prev.filter(installed => installed.id !== app.id));
    alert(`${app.name} has been uninstalled.`);
  };

  const handleOpen = (app: App) => {
    alert(`Opening ${app.name}...`);
  };

  const isAppInstalled = (app: App) => {
    return installedApps.some(installed => installed.id === app.id);
  };

  const handleCategoryReset = () => {
    setSelectedCategory('All');
  };

  const isDashboardPage = location.pathname === '/profile' || location.pathname.startsWith('/admin') || location.pathname.startsWith('/developer') || location.pathname.startsWith('/user');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {!isDashboardPage && (
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeSection={activeSection}
          onSectionChange={handleNavigation}
          onCategoryReset={handleCategoryReset}
          showLogin={showLogin}
          onLoginToggle={() => setShowLogin(!showLogin)}
          onUserIconClick={handleUserIconClick}
          showUserDropdown={showUserDropdown}
          onLogout={handleLogout}
        />
      )}

      <Routes>
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/" element={
          <>
            <Hero activeSection="APPS" />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <AppsPage
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                selectedPlatform={selectedPlatform}
                onCategoryChange={setSelectedCategory}
                onPlatformChange={setSelectedPlatform}
                viewMode={viewMode}
                setViewMode={setViewMode}
                onGetApp={handleGetApp}
                onUninstall={handleUninstall}
                onOpen={handleOpen}
                isAppInstalled={isAppInstalled}
              />
            </main>
            {!isDashboardPage && <Footer />}
          </>
        } />
        <Route path="/games" element={
          <>
            <Hero activeSection="GAMES" />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <GamesPage
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                selectedPlatform={selectedPlatform}
                onCategoryChange={setSelectedCategory}
                onPlatformChange={setSelectedPlatform}
                viewMode={viewMode}
                setViewMode={setViewMode}
                onGetApp={handleGetApp}
                onUninstall={handleUninstall}
                onOpen={handleOpen}
                isAppInstalled={isAppInstalled}
              />
            </main>
            {!isDashboardPage && <Footer />}
          </>
        } />
        <Route path="/kids" element={
          <>
            <Hero activeSection="KIDS" />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <KidsPage
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                selectedPlatform={selectedPlatform}
                onCategoryChange={setSelectedCategory}
                onPlatformChange={setSelectedPlatform}
                viewMode={viewMode}
                setViewMode={setViewMode}
                onGetApp={handleGetApp}
                onUninstall={handleUninstall}
                onOpen={handleOpen}
                isAppInstalled={isAppInstalled}
              />
            </main>
            {!isDashboardPage && <Footer />}
          </>
        } />
        <Route path="/windows" element={
          <>
            <Hero activeSection="APPS" />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <AppsPage
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                selectedPlatform="Windows"
                onCategoryChange={setSelectedCategory}
                onPlatformChange={setSelectedPlatform}
                viewMode={viewMode}
                setViewMode={setViewMode}
                onGetApp={handleGetApp}
                onUninstall={handleUninstall}
                onOpen={handleOpen}
                isAppInstalled={isAppInstalled}
              />
            </main>
            {!isDashboardPage && <Footer />}
          </>
        } />
        <Route path="/macos" element={
          <>
            <Hero activeSection="APPS" />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <AppsPage
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                selectedPlatform="macOS"
                onCategoryChange={setSelectedCategory}
                onPlatformChange={setSelectedPlatform}
                viewMode={viewMode}
                setViewMode={setViewMode}
                onGetApp={handleGetApp}
                onUninstall={handleUninstall}
                onOpen={handleOpen}
                isAppInstalled={isAppInstalled}
              />
            </main>
            {!isDashboardPage && <Footer />}
          </>
        } />
        <Route path="/android" element={
          <>
            <Hero activeSection="APPS" />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <AppsPage
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                selectedPlatform="Android"
                onCategoryChange={setSelectedCategory}
                onPlatformChange={setSelectedPlatform}
                viewMode={viewMode}
                setViewMode={setViewMode}
                onGetApp={handleGetApp}
                onUninstall={handleUninstall}
                onOpen={handleOpen}
                isAppInstalled={isAppInstalled}
              />
            </main>
            {!isDashboardPage && <Footer />}
          </>
        } />
        <Route path="/ios" element={
          <>
            <Hero activeSection="APPS" />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <AppsPage
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                selectedPlatform="iOS"
                onCategoryChange={setSelectedCategory}
                onPlatformChange={setSelectedPlatform}
                viewMode={viewMode}
                setViewMode={setViewMode}
                onGetApp={handleGetApp}
                onUninstall={handleUninstall}
                onOpen={handleOpen}
                isAppInstalled={isAppInstalled}
              />
            </main>
            {!isDashboardPage && <Footer />}
          </>
        } />
        <Route path="/testimonials" element={<><TestimonialsPage /><Footer /></>} />
        <Route path="/features" element={<><FeaturesPage /><Footer /></>} />
        <Route path="/pricing" element={<><PricingPage /><Footer /></>} />
        <Route path="/news" element={<><NewsPage /><Footer /></>} />
        <Route path="/partners" element={<><PartnersPage /><Footer /></>} />
        <Route path="/help" element={<><HelpPage /><Footer /></>} />
        <Route path="/contact" element={<><ContactPage /><Footer /></>} />
        <Route path="/faq" element={<><FaqPage /><Footer /></>} />
        <Route path="/privacy" element={<><PrivacyPage /><Footer /></>} />
        <Route path="/about" element={<><AboutPage /><Footer /></>} />
        <Route path="/careers" element={<><CareersPage /><Footer /></>} />
        <Route path="/blog" element={<><BlogPage /><Footer /></>} />
        <Route path="/press" element={<><PressPage /><Footer /></>} />
        <Route path="/standards" element={<><StandardsPage /><Footer /></>} />
        <Route path="/policies" element={<><AppHubPoliciesPage /><Footer /></>} />
        <Route path="/app-review-checklist" element={<><AppReviewChecklistPage /><Footer /></>} />
        <Route path="/app-approval-checklist" element={<><AppApprovalChecklistPage /><Footer /></>} />
        <Route path="/developer-guidelines" element={<><DeveloperGuidelinesPage /><Footer /></>} />
        <Route path="/payment" element={<PaymentPage />} />

        {/* Admin Dashboard Routes */}
        <Route path="/admin" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="overview" onNavigate={handleAdminNavigation}>
              <AdminOverview />
            </DashboardLayout>
          ) : (
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="text-center py-20">
                <div className="max-w-md mx-auto">
                  <div className="mb-8">
                    <Shield className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Restricted</h2>
                    <p className="text-gray-600">You need to be logged in to access the admin dashboard.</p>
                  </div>
                  <button
                    onClick={() => setShowLogin(true)}
                    className="bg-gradient-to-r from-[#3b82f6] to-[#f97316] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    Log In Now
                  </button>
                </div>
              </div>
            </main>
          )
        } />
        <Route path="/admin/overview" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="overview" onNavigate={handleAdminNavigation}>
              <AdminOverview />
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/apps" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="apps" onNavigate={handleAdminNavigation}>
              <AdminApps />
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/users" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="users" onNavigate={handleAdminNavigation}>
              <AdminUsers />
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/developers" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="developers" onNavigate={handleAdminNavigation}>
              <AdminDevelopers />
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/categories" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="categories" onNavigate={handleAdminNavigation}>
              <AdminCategories />
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/analytics" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="analytics" onNavigate={handleAdminNavigation}>
              <AdminAnalytics />
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/storage" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="storage" onNavigate={handleAdminNavigation}>
              <AdminStorage />
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/downloads" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="downloads" onNavigate={handleAdminNavigation}>
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Downloads</h1>
                  <p className="text-gray-600 mt-1">Track app downloads and statistics</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <p className="text-gray-500">Downloads page - Coming soon</p>
                </div>
              </div>
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/apps-all" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="apps" onNavigate={handleAdminNavigation}>
              <AdminApps filter="all" />
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/apps-pending" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="apps" onNavigate={handleAdminNavigation}>
              <AdminApps filter="pending" />
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/apps-rejected" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="apps" onNavigate={handleAdminNavigation}>
              <AdminApps filter="rejected" />
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/profile" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="profile" onNavigate={handleAdminNavigation}>
              <AdminProfile />
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/security" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="security" onNavigate={handleAdminNavigation}>
              <AdminSecurity />
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/monetization" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="monetization" onNavigate={handleAdminNavigation}>
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Monetization</h1>
                  <p className="text-gray-600 mt-1">Revenue and monetization settings</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <p className="text-gray-500">Monetization page - Coming soon</p>
                </div>
              </div>
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/notifications" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="notifications" onNavigate={handleAdminNavigation}>
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
                  <p className="text-gray-600 mt-1">Manage system notifications</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <p className="text-gray-500">Notifications page - Coming soon</p>
                </div>
              </div>
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/settings" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="settings" onNavigate={handleAdminNavigation}>
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Platform Settings</h1>
                  <p className="text-gray-600 mt-1">Configure platform settings</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <p className="text-gray-500">Settings page - Coming soon</p>
                </div>
              </div>
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/roles" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="roles" onNavigate={handleAdminNavigation}>
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Roles & Permissions</h1>
                  <p className="text-gray-600 mt-1">Manage user roles and permissions</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <p className="text-gray-500">Roles & Permissions page - Coming soon</p>
                </div>
              </div>
            </DashboardLayout>
          ) : <div />
        } />
        <Route path="/admin/legal" element={
          isLoggedIn && user ? (
            <DashboardLayout activePage="legal" onNavigate={handleAdminNavigation}>
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Legal & Policies</h1>
                  <p className="text-gray-600 mt-1">Manage legal documents and policies</p>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <p className="text-gray-500">Legal & Policies page - Coming soon</p>
                </div>
              </div>
            </DashboardLayout>
          ) : <div />
        } />

        {/* Developer Dashboard Routes */}
        <Route path="/developer/*" element={
          isLoggedIn && user ? (
            <DeveloperLayout />
          ) : (
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="text-center py-20">
                <div className="max-w-md mx-auto">
                  <div className="mb-8">
                    <Shield className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Restricted</h2>
                    <p className="text-gray-600">You need to be logged in to access the developer dashboard.</p>
                  </div>
                  <button
                    onClick={() => setShowLogin(true)}
                    className="bg-gradient-to-r from-[#3b82f6] to-[#f97316] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    Log In Now
                  </button>
                </div>
              </div>
            </main>
          )
        } />

        {/* User Dashboard Routes */}
        <Route path="/user/*" element={
          isLoggedIn && user ? (
            <UserDashboardLayout>
              <Routes>
                <Route path="/" element={<UserDashboard />} />
                <Route path="/profile" element={<UserProfile />} />
                <Route path="/activity" element={<UserActivity />} />
                <Route path="/security" element={<UserSecurity />} />
              </Routes>
            </UserDashboardLayout>
          ) : (
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="text-center py-20">
                <div className="max-w-md mx-auto">
                  <div className="mb-8">
                    <Shield className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Restricted</h2>
                    <p className="text-gray-600">You need to be logged in to access your dashboard.</p>
                  </div>
                  <button
                    onClick={() => setShowLogin(true)}
                    className="bg-gradient-to-r from-[#3b82f6] to-[#f97316] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
                  >
                    Log In Now
                  </button>
                </div>
              </div>
            </main>
          )
        } />
      </Routes>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
      <LiveChatWidget />
      <BackToTop />
    </div>
  );
}

export default App;
