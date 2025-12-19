import { Package, Download, Users, HardDrive, TrendingUp, TrendingDown } from 'lucide-react';
import { mockApps, mockUsers, mockCategories } from '../../data/mockData for admin';

const Overview = () => {
  const totalDownloads = mockApps.reduce((sum, app) => sum + app.downloads, 0);
  const pendingApps = mockApps.filter(app => app.status === 'pending').length;

  const stats = [
    {
      title: 'Total Apps',
      value: mockApps.length.toString(),
      change: '+12.5%',
      trend: 'up' as const,
      icon: Package,
      color: 'from-[#3B9FD8] to-[#2B7FB8]',
    },
    {
      title: 'Total Downloads',
      value: `${(totalDownloads / 1000).toFixed(0)}K`,
      change: '+18.2%',
      trend: 'up' as const,
      icon: Download,
      color: 'from-[#F59E42] to-[#E67E22]',
    },
    {
      title: 'Active Users',
      value: mockUsers.length.toString(),
      change: '+8.1%',
      trend: 'up' as const,
      icon: Users,
      color: 'from-[#3B9FD8] to-[#F59E42]',
    },
    {
      title: 'Pending Review',
      value: pendingApps.toString(),
      change: pendingApps > 0 ? '-2.3%' : 'No pending',
      trend: 'down' as const,
      icon: HardDrive,
      color: 'from-[#2B7FB8] to-[#3B9FD8]',
    },
  ];

  const recentApps = mockApps.slice(0, 4);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your platform.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                <div className="flex items-center gap-1 mt-2">
                  {stat.trend === 'up' ? (
                    <TrendingUp size={16} className="text-green-500" />
                  ) : (
                    <TrendingDown size={16} className="text-red-500" />
                  )}
                  <span
                    className={`text-sm font-medium ${
                      stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
                    }`}
                  >
                    {stat.change}
                  </span>
                  <span className="text-sm text-gray-500">vs last month</span>
                </div>
              </div>
              <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon size={28} className="text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent App Submissions</h2>
          <div className="space-y-4">
            {recentApps.map((app, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                <div>
                  <p className="font-medium text-gray-900">{app.name}</p>
                  <p className="text-sm text-gray-500">{app.developer}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      app.status === 'approved'
                        ? 'bg-green-100 text-green-700'
                        : app.status === 'rejected'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {app.status}
                  </span>
                  <span className="text-sm text-gray-400">{app.submittedDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Categories</h2>
          <div className="space-y-3">
            {mockCategories.map((category, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{category.name}</span>
                  <span className="text-sm text-gray-500">{category.appsCount} apps</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-[#3B9FD8] to-[#F59E42] h-2 rounded-full transition-all"
                    style={{ width: `${(category.appsCount / 45) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Overview;
