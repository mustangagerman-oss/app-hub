import {
  LayoutDashboard,
  Package,
  FolderTree,
  Users,
  UserCircle,
  Download,
  HardDrive,
  BarChart3,
  DollarSign,
  Bell,
  Settings,
  Shield,
  FileText,
  ChevronDown,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

const Sidebar = ({ activePage, onNavigate, isMobileOpen, onMobileClose }: SidebarProps) => {
  const [appsExpanded, setAppsExpanded] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    {
      id: 'apps',
      label: 'Apps',
      icon: Package,
      hasSubmenu: true,
      submenu: [
        { id: 'apps-all', label: 'All Apps' },
        { id: 'apps-pending', label: 'Pending' },
        { id: 'apps-rejected', label: 'Rejected' },
      ],
    },
    { id: 'categories', label: 'Categories', icon: FolderTree },
    { id: 'developers', label: 'Developers', icon: Users },
    { id: 'users', label: 'Users', icon: UserCircle },
    { id: 'downloads', label: 'Downloads', icon: Download },
    { id: 'storage', label: 'Storage', icon: HardDrive },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'monetization', label: 'Monetization', icon: DollarSign },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Platform Settings', icon: Settings },
    { id: 'roles', label: 'Roles & Permissions', icon: Shield },
    { id: 'legal', label: 'Legal & Policies', icon: FileText },
  ];

  const handleItemClick = (id: string) => {
    if (id === 'apps') {
      setAppsExpanded(!appsExpanded);
    } else {
      onNavigate(id);
      onMobileClose();
    }
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 z-50 transform transition-transform duration-300 ease-in-out ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <button 
              onClick={() => navigate('/')}
              className="flex flex-col gap-1 hover:opacity-80 transition-opacity cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <img src="/IRU APP HUB 2.png" alt="IRU APP HUB" className="h-10 w-10" />
                <span className="font-bold text-lg text-gray-800">IRU APP HUB</span>
              </div>
              <span className="text-xs font-semibold text-[#3B9FD8] ml-13 px-2 py-1 bg-blue-50 rounded">ADMIN PANEL</span>
            </button>
            <button onClick={onMobileClose} className="lg:hidden text-gray-600">
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto py-4">
            <ul className="space-y-1 px-3">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleItemClick(item.id)}
                    className={`w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      activePage === item.id
                        ? 'bg-gradient-to-r from-[#3B9FD8] to-[#2B7FB8] text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon size={20} />
                      <span>{item.label}</span>
                    </div>
                    {item.hasSubmenu && (
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${appsExpanded ? 'rotate-180' : ''}`}
                      />
                    )}
                  </button>
                  {item.hasSubmenu && appsExpanded && (
                    <ul className="mt-1 ml-4 space-y-1">
                      {item.submenu?.map((subItem) => (
                        <li key={subItem.id}>
                          <button
                            onClick={() => {
                              onNavigate(subItem.id);
                              onMobileClose();
                            }}
                            className={`w-full flex items-center px-4 py-2 rounded-lg text-sm transition-colors ${
                              activePage === subItem.id
                                ? 'bg-[#F59E42] text-white'
                                : 'text-gray-600 hover:bg-gray-100'
                            }`}
                          >
                            {subItem.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
