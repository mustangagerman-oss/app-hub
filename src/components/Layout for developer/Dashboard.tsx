import { useState, ReactNode } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/useAuth';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import UploadApps from '../../pages/developer/UploadApps';
import VersionHistory from '../../pages/developer/VersionHistory';
import Stats from '../../pages/developer/Stats';
import Profile from '../../pages/developer/Profile';

export type PageType = 'upload' | 'history' | 'stats' | 'profile';

interface DeveloperLayoutProps {
  children?: ReactNode;
}

function DeveloperLayout({ children }: DeveloperLayoutProps) {
  const [activePage, setActivePage] = useState<PageType>('upload');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleNavigate = (page: PageType) => {
    setActivePage(page);
    navigate(`/developer/${page}`);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        activePage={activePage}
        setActivePage={handleNavigate}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="flex-1 flex flex-col min-h-screen lg:ml-64">
        <Topbar
          user={user}
          setSidebarOpen={setSidebarOpen}
          setActivePage={handleNavigate}
        />

        <main className="flex-1 p-4 md:p-6 lg:p-8 mt-16">
          {children ? (
            children
          ) : (
            <Routes>
              <Route path="/" element={<UploadApps />} />
              <Route path="upload" element={<UploadApps />} />
              <Route path="history" element={<VersionHistory />} />
              <Route path="stats" element={<Stats />} />
              <Route path="profile" element={<Profile user={user} />} />
            </Routes>
          )}
        </main>
      </div>
    </div>
  );
}

export default DeveloperLayout;
