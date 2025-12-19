import { Search, LayoutDashboard, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import LoginModal from './LoginModal';
import { useAuth } from '../contexts/useAuth';

type NavSection = 'APPS' | 'GAMES' | 'KIDS' | 'PROFILE';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeSection: NavSection;
  onSectionChange: (section: NavSection) => void;
  onCategoryReset: () => void;
  showLogin: boolean;
  onLoginToggle: () => void;
  onUserIconClick: () => void;
  showUserDropdown: boolean;
  onLogout: () => void;
}

export default function Header({
  searchQuery,
  onSearchChange,
  activeSection,
  onSectionChange,
  onCategoryReset,
  showLogin,
  onLoginToggle,
  onUserIconClick,
  showUserDropdown,
  onLogout
}: HeaderProps) {
  const navigate = useNavigate();
  const { user, isLoggedIn } = useAuth();

  const handleDashboardClick = () => {
    // Close dropdown
    if (showUserDropdown) {
      onUserIconClick();
    }
    
    // Redirect based on user role
    if (user?.role === 'ADMIN') {
      navigate('/admin');
    } else if (user?.role === 'DEVELOPER') {
      navigate('/developer/profile');
    } else {
      navigate('/user/');
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
            title="Go to home"
          >
            <img
              src="/IRU APP HUB 2.png"
              alt="IRU App Hub"
              className="h-12 w-auto"
            />
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-[#3b82f6] to-[#f97316] bg-clip-text text-transparent">
                IRU App Hub
              </h1>
              <p className="text-xs text-gray-500">Your Universal App Store</p>
            </div>
          </button>

          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search apps, games, and more..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={onUserIconClick}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  title="User menu"
                >
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#f97316] flex items-center justify-center text-white font-semibold text-sm overflow-hidden border border-[#3B8FCC]">
                    {user?.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user?.name}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                    ) : (
                      user?.name?.charAt(0)?.toUpperCase() || 'U'
                    )}
                  </div>
                </button>
                {showUserDropdown && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <div className="px-4 py-3 border-b border-gray-200">
                      <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                      <p className="text-xs text-gray-500">Logged in</p>
                    </div>
                    <button
                      onClick={handleDashboardClick}
                      className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-3"
                    >
                      <LayoutDashboard className="h-5 w-5 text-blue-500" />
                      <span>Dashboard</span>
                    </button>
                    <button
                      onClick={onLogout}
                      className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-3"
                    >
                      <LogOut className="h-5 w-5 text-red-500" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onLoginToggle}
                className="bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Sign In
              </button>
            )}
          </div>
        </div>

        <div className="md:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search apps..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <nav className="border-t border-gray-200 -mb-px flex space-x-8">
          <button
            onClick={() => {
              onSectionChange('APPS');
              onCategoryReset();
            }}
            className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeSection === 'APPS'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <span>APPS</span>
          </button>
          <button
            onClick={() => {
              onSectionChange('GAMES');
              onCategoryReset();
            }}
            className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeSection === 'GAMES'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <span>GAMES</span>
          </button>
          <button
            onClick={() => {
              onSectionChange('KIDS');
              onCategoryReset();
            }}
            className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeSection === 'KIDS'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <span>KIDS</span>
          </button>
        </nav>
      </div>

      {showLogin && <LoginModal onClose={onLoginToggle} />}
    </header>
  );
}
