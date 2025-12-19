import { Upload, History, BarChart3, User, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageType } from './Dashboard';

interface SidebarProps {
  activePage: PageType;
  setActivePage: (page: PageType) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

function Sidebar({ activePage, setActivePage, sidebarOpen, setSidebarOpen }: SidebarProps) {
  const navigate = useNavigate();
  const menuItems = [
    { id: 'upload' as PageType, label: 'Upload Apps', icon: Upload },
    { id: 'history' as PageType, label: 'Version History', icon: History },
    { id: 'stats' as PageType, label: 'Stats', icon: BarChart3 },
    { id: 'profile' as PageType, label: 'Profile / Settings', icon: User },
  ];

  const handleMenuClick = (page: PageType) => {
    setActivePage(page);
    setSidebarOpen(false);
  };

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-30 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <button 
            onClick={() => navigate('/')}
            className="flex flex-col gap-1 hover:opacity-80 transition-opacity cursor-pointer"
          >
            <div className="flex items-center space-x-3">
              <img src="/IRU APP HUB 2.png" alt="IRU APP HUB" className="h-10 w-10" />
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                IRU APP HUB
              </span>
            </div>
            <span className="text-xs font-semibold text-[#F59E42] ml-13 px-2 py-1 bg-orange-50 rounded">DEVELOPER PANEL</span>
          </button>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-500 to-orange-500 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
