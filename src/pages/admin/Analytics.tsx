import { TrendingUp, Download, Users, Eye, ArrowUp } from 'lucide-react';

const Analytics = () => {
  const monthlyData = [
    { month: 'Jan', downloads: 45000, users: 12000 },
    { month: 'Feb', downloads: 52000, users: 15000 },
    { month: 'Mar', downloads: 48000, users: 14000 },
    { month: 'Apr', downloads: 61000, users: 18000 },
    { month: 'May', downloads: 55000, users: 16500 },
    { month: 'Jun', downloads: 67000, users: 20000 },
    { month: 'Jul', downloads: 72000, users: 22000 },
    { month: 'Aug', downloads: 68000, users: 21000 },
    { month: 'Sep', downloads: 75000, users: 23500 },
    { month: 'Oct', downloads: 82000, users: 25000 },
    { month: 'Nov', downloads: 88000, users: 27000 },
    { month: 'Dec', downloads: 95000, users: 30000 },
  ];

  const maxDownloads = Math.max(...monthlyData.map((d) => d.downloads));
  const maxUsers = Math.max(...monthlyData.map((d) => d.users));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-1">Track your platform's performance and growth</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Views', value: '1.2M', change: '+15.3%', icon: Eye, color: 'from-[#3B9FD8] to-[#2B7FB8]' },
          {
            label: 'Downloads',
            value: '845K',
            change: '+22.5%',
            icon: Download,
            color: 'from-[#F59E42] to-[#E67E22]',
          },
          { label: 'Active Users', value: '45.6K', change: '+8.1%', icon: Users, color: 'from-[#3B9FD8] to-[#F59E42]' },
          {
            label: 'Growth Rate',
            value: '12.8%',
            change: '+2.4%',
            icon: TrendingUp,
            color: 'from-green-500 to-green-600',
          },
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                <div className="flex items-center gap-1 mt-2">
                  <ArrowUp size={16} className="text-green-500" />
                  <span className="text-sm font-medium text-green-500">{stat.change}</span>
                </div>
              </div>
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon size={24} className="text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Downloads & User Growth</h2>
            <p className="text-sm text-gray-500 mt-1">Monthly statistics for 2025</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#3B9FD8]"></div>
              <span className="text-sm text-gray-600">Downloads</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#F59E42]"></div>
              <span className="text-sm text-gray-600">Users</span>
            </div>
          </div>
        </div>

        <div className="h-80 flex items-end justify-between gap-2">
          {monthlyData.map((data, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex flex-col items-center gap-1">
                <div className="relative w-full flex items-end gap-1">
                  <div
                    className="flex-1 bg-gradient-to-t from-[#3B9FD8] to-[#2B7FB8] rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                    style={{ height: `${(data.downloads / maxDownloads) * 240}px` }}
                    title={`Downloads: ${data.downloads.toLocaleString()}`}
                  ></div>
                  <div
                    className="flex-1 bg-gradient-to-t from-[#F59E42] to-[#E67E22] rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                    style={{ height: `${(data.users / maxUsers) * 240}px` }}
                    title={`Users: ${data.users.toLocaleString()}`}
                  ></div>
                </div>
              </div>
              <span className="text-xs text-gray-500 font-medium">{data.month}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Apps</h2>
          <div className="space-y-4">
            {[
              { name: 'Budget Planner', downloads: 45670, percentage: 85 },
              { name: 'Fitness Tracker', downloads: 34210, percentage: 68 },
              { name: 'Music Studio', downloads: 23100, percentage: 52 },
              { name: 'Photo Editor Pro', downloads: 12450, percentage: 35 },
              { name: 'Recipe Master', downloads: 8920, percentage: 25 },
            ].map((app, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{app.name}</span>
                  <span className="text-sm text-gray-500">{app.downloads.toLocaleString()} downloads</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-[#3B9FD8] to-[#F59E42] h-2 rounded-full transition-all"
                    style={{ width: `${app.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">User Distribution</h2>
          <div className="space-y-4">
            {[
              { platform: 'Mobile (Android)', users: 18500, percentage: 62, color: 'from-[#3B9FD8] to-[#2B7FB8]' },
              { platform: 'Mobile (iOS)', users: 8900, percentage: 30, color: 'from-[#F59E42] to-[#E67E22]' },
              { platform: 'Web', users: 2400, percentage: 8, color: 'from-gray-400 to-gray-500' },
            ].map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{item.platform}</span>
                  <span className="text-sm text-gray-500">
                    {item.users.toLocaleString()} users ({item.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`bg-gradient-to-r ${item.color} h-3 rounded-full transition-all`}
                    style={{ width: `${item.percentage}%` }}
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

export default Analytics;
