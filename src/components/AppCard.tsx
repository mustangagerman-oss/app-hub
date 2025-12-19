import { Star, Download, Monitor, Laptop, Smartphone, Play, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { type App } from '../data/apps';

interface AppCardProps {
  app: App;
  viewMode: 'grid' | 'list';
  isInstalled: boolean;
  onGetApp?: (app: App) => void;
  onUninstall?: (app: App) => void;
  onOpen?: (app: App) => void;
}

export default function AppCard({ app, viewMode, isInstalled, onGetApp, onUninstall, onOpen }: AppCardProps) {
  const [isInstalling, setIsInstalling] = useState(false);
  const [installProgress, setInstallProgress] = useState(0);
  const getPlatformIcon = (platform: string) => {
    if (platform === 'Windows' || platform === 'Linux') return <Monitor className="h-3 w-3" />;
    if (platform === 'macOS') return <Laptop className="h-3 w-3" />;
    if (platform === 'Android' || platform === 'iOS') return <Smartphone className="h-3 w-3" />;
    return null;
  };

  const handleInstall = () => {
    if (isInstalled) return;

    setIsInstalling(true);
    setInstallProgress(0);

    const interval = setInterval(() => {
      setInstallProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsInstalling(false);
          onGetApp?.(app);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
          <img src={app.icon} alt={app.name} className="w-full h-full object-contain" />
        </div>
        <div className="flex-1 p-4 flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-1">{app.name}</h3>
            <p className="text-sm text-gray-500 mb-1">{app.developer}</p>
            <p className="text-xs text-gray-400 mb-2">{app.description}</p>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1 text-amber-500">
                <Star className="h-4 w-4 fill-current" />
                <span className="font-semibold">{app.rating}</span>
              </div>
              <div className="flex items-center space-x-1 text-gray-600">
                <Download className="h-4 w-4" />
                <span>{app.downloads}</span>
              </div>
              <div className="flex items-center space-x-1 text-gray-500">
                {app.platforms.slice(0, 3).map((platform, idx) => (
                  <span key={idx}>{getPlatformIcon(platform)}</span>
                ))}
                {app.platforms.length > 3 && (
                  <span className="text-xs">+{app.platforms.length - 3}</span>
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end justify-center space-y-2">
            <span className="text-lg font-bold text-blue-600">{app.price}</span>
            {isInstalled ? (
              <div className="flex space-x-2">
                <button
                  onClick={() => onOpen?.(app)}
                  className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-green-600 transition-all duration-200 flex items-center space-x-1"
                >
                  <Play className="h-4 w-4" />
                  <span>Open</span>
                </button>
                <button
                  onClick={() => onUninstall?.(app)}
                  className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-red-600 transition-all duration-200 flex items-center space-x-1"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Uninstall</span>
                </button>
              </div>
            ) : isInstalling ? (
              <div className="flex flex-col items-center space-y-1">
                <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-500 transition-all duration-300"
                    style={{ width: `${installProgress}%` }}
                  ></div>
                </div>
                <span className="text-xs text-gray-600">{installProgress}%</span>
              </div>
            ) : (
              <button
                onClick={handleInstall}
                className="bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white px-6 py-2 rounded-full text-sm font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Install
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-blue-100 h-40 flex items-center justify-center p-8">
        <img
          src={app.icon}
          alt={app.name}
          className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-sm font-bold text-blue-600">{app.price}</span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-1 truncate">
          {app.name}
        </h3>
        <p className="text-sm text-gray-500 mb-2 truncate">{app.developer}</p>
        <p className="text-xs text-gray-400 mb-3 line-clamp-2 h-8">{app.description}</p>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1 text-amber-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="font-semibold text-gray-900 text-sm">{app.rating}</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-600">
            <Download className="h-4 w-4" />
            <span className="text-sm">{app.downloads}</span>
          </div>
        </div>

        <div className="flex items-center space-x-1 mb-4 text-gray-400">
          {app.platforms.slice(0, 4).map((platform, idx) => (
            <span key={idx} title={platform}>{getPlatformIcon(platform)}</span>
          ))}
          {app.platforms.length > 4 && (
            <span className="text-xs text-gray-500">+{app.platforms.length - 4}</span>
          )}
        </div>

        {isInstalled ? (
          <div className="flex space-x-2">
            <button
              onClick={() => onOpen?.(app)}
              className="flex-1 bg-green-500 text-white py-2.5 rounded-lg font-semibold hover:bg-green-600 transition-all duration-200 flex items-center justify-center space-x-1"
            >
              <Play className="h-4 w-4" />
              <span>Open</span>
            </button>
            <button
              onClick={() => onUninstall?.(app)}
              className="flex-1 bg-red-500 text-white py-2.5 rounded-lg font-semibold hover:bg-red-600 transition-all duration-200 flex items-center justify-center space-x-1"
            >
              <Trash2 className="h-4 w-4" />
              <span>Uninstall</span>
            </button>
          </div>
        ) : isInstalling ? (
          <div className="flex flex-col items-center space-y-2">
            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{ width: `${installProgress}%` }}
              ></div>
            </div>
            <span className="text-sm text-gray-600">Installing... {installProgress}%</span>
          </div>
        ) : (
          <button
            onClick={handleInstall}
            className="w-full bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white py-2.5 rounded-lg font-semibold hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200"
          >
            Install
          </button>
        )}
      </div>
    </div>
  );
}
