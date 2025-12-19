import { Grid, List, Search, Monitor, Laptop, Smartphone } from 'lucide-react';
import AppCard from '../components/AppCard';
import { realApps, categories, type App } from '../data/apps';

type Platform = 'All' | 'Windows' | 'macOS' | 'Android' | 'iOS' | 'Linux';

interface KidsPageProps {
  searchQuery: string;
  selectedCategory: string;
  selectedPlatform: Platform;
  onCategoryChange: (category: string) => void;
  onPlatformChange: (platform: Platform) => void;
  viewMode: 'grid' | 'list';
  setViewMode: (mode: 'grid' | 'list') => void;
  onGetApp: (app: App) => void;
  onUninstall: (app: App) => void;
  onOpen: (app: App) => void;
  isAppInstalled: (app: App) => boolean;
}

export default function KidsPage({
  searchQuery,
  selectedCategory,
  selectedPlatform,
  onCategoryChange,
  onPlatformChange,
  viewMode,
  setViewMode,
  onGetApp,
  onUninstall,
  onOpen,
  isAppInstalled
}: KidsPageProps) {
  const filteredApps = realApps.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         app.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         app.developer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || app.category === selectedCategory;
    const matchesPlatform = selectedPlatform === 'All' || app.platforms.includes(selectedPlatform);
    const matchesSection = app.type === 'kids';

    return matchesSearch && matchesCategory && matchesPlatform && matchesSection;
  });

  const featuredApps = filteredApps.filter(app => app.featured);

  return (
    <>
      <div className="mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Platform</h3>
        <div className="flex flex-wrap gap-3">
          {(['All', 'Windows', 'macOS', 'Android', 'iOS', 'Linux'] as Platform[]).map((platform) => (
            <button
              key={platform}
              onClick={() => onPlatformChange(platform)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                selectedPlatform === platform
                  ? 'bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {platform === 'Windows' && <Monitor className="h-4 w-4" />}
              {platform === 'macOS' && <Laptop className="h-4 w-4" />}
              {(platform === 'Android' || platform === 'iOS') && <Smartphone className="h-4 w-4" />}
              <span>{platform}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Categories</h3>
        <div className="flex flex-wrap gap-3">
          {categories.filter(cat => cat.name === 'Kids' || cat.name === 'Education' || cat.name === 'All').map((category) => (
            <button
              key={category.name}
              onClick={() => onCategoryChange(category.name)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === category.name
                  ? 'bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      {selectedCategory === 'All' && selectedPlatform === 'All' && featuredApps.length > 0 && (
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Featured Apps for Kids</h2>
              <p className="text-gray-600">Safe and educational picks for children</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredApps.map((app) => (
              <AppCard key={app.id} app={app} viewMode="grid" isInstalled={isAppInstalled(app)} onGetApp={onGetApp} onUninstall={onUninstall} onOpen={onOpen} />
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              {selectedCategory === 'All' ? 'All Kids Apps' : selectedCategory}
            </h3>
            <p className="text-gray-600 mt-1">
              {filteredApps.length} apps for kids available
              {selectedPlatform !== 'All' && ` for ${selectedPlatform}`}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'grid'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              <Grid className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'list'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              <List className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'flex flex-col space-y-4'
          }
        >
          {filteredApps.map((app) => (
            <AppCard key={app.id} app={app} viewMode={viewMode} isInstalled={isAppInstalled(app)} onGetApp={onGetApp} onUninstall={onUninstall} onOpen={onOpen} />
          ))}
        </div>

        {filteredApps.length === 0 && (
          <div className="text-center py-16">
            <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No kids apps found
            </h3>
            <p className="text-gray-500">
              Try adjusting your filters or search terms
            </p>
          </div>
        )}
      </section>
    </>
  );
}
