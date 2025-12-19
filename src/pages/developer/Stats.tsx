import { useState } from 'react';
import { TrendingUp, Users, Download, Star } from 'lucide-react';

function Stats() {
  const [timeRange, setTimeRange] = useState('7days');

  const stats = [
    {
      label: 'Total Downloads',
      value: '45,231',
      change: '+12.5%',
      icon: Download,
      color: 'bg-blue-500',
    },
    {
      label: 'Active Users',
      value: '18,942',
      change: '+8.2%',
      icon: Users,
      color: 'bg-orange-500',
    },
    {
      label: 'Average Rating',
      value: '4.7',
      change: '+0.3',
      icon: Star,
      color: 'bg-yellow-500',
    },
    {
      label: 'Growth Rate',
      value: '23.4%',
      change: '+5.1%',
      icon: TrendingUp,
      color: 'bg-green-500',
    },
  ];

  const downloadData = [
    { date: 'Mon', downloads: 320 },
    { date: 'Tue', downloads: 450 },
    { date: 'Wed', downloads: 380 },
    { date: 'Thu', downloads: 520 },
    { date: 'Fri', downloads: 610 },
    { date: 'Sat', downloads: 480 },
    { date: 'Sun', downloads: 390 },
  ];

  const maxDownloads = Math.max(...downloadData.map((d) => d.downloads));

  const topApps = [
    { name: 'TaskManager Pro', downloads: 15420, rating: 4.8 },
    { name: 'CodeEditor Plus', downloads: 8920, rating: 4.6 },
    { name: 'MediaPlayer X', downloads: 6543, rating: 4.7 },
    { name: 'PhotoEdit Studio', downloads: 5234, rating: 4.5 },
    { name: 'Notes Manager', downloads: 4821, rating: 4.4 },
  ];

  return (
    <div>
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics Dashboard</h1>
          <p className="text-gray-600">Track your app performance and user engagement</p>
        </div>

        <div className="mt-4 md:mt-0">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
                <span className="text-sm font-semibold text-green-600">{stat.change}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Downloads Overview</h2>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Downloads</span>
            </div>
          </div>

          <div className="h-80 flex items-end space-x-4">
            {downloadData.map((item, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div className="w-full bg-gray-100 rounded-t-lg relative group">
                  <div
                    className="bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-300 hover:from-blue-600 hover:to-blue-500"
                    style={{
                      height: `${(item.downloads / maxDownloads) * 300}px`,
                    }}
                  >
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {item.downloads} downloads
                    </div>
                  </div>
                </div>
                <div className="mt-2 text-sm text-gray-600 font-medium">{item.date}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Top Performing Apps</h2>

          <div className="space-y-4">
            {topApps.map((app, index) => (
              <div key={index} className="flex items-center justify-between pb-4 border-b border-gray-100 last:border-0">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-sm font-semibold text-gray-900">{app.name}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-xs text-gray-600">
                    <span className="flex items-center">
                      <Download size={12} className="mr-1" />
                      {app.downloads.toLocaleString()}
                    </span>
                    <span className="flex items-center">
                      <Star size={12} className="mr-1 text-yellow-500" />
                      {app.rating}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-blue-500 to-orange-500 text-white rounded-full text-sm font-bold">
                  {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">User Engagement</h2>

          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Daily Active Users</span>
                <span className="text-sm font-semibold text-gray-900">72%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '72%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Session Duration</span>
                <span className="text-sm font-semibold text-gray-900">58%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '58%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Retention Rate</span>
                <span className="text-sm font-semibold text-gray-900">84%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '84%' }}></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">User Satisfaction</span>
                <span className="text-sm font-semibold text-gray-900">91%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '91%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Platform Distribution</h2>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🤖</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Android</p>
                  <p className="text-xs text-gray-600">18,234 downloads</p>
                </div>
              </div>
              <span className="text-lg font-bold text-gray-900">45%</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🍎</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">iOS</p>
                  <p className="text-xs text-gray-600">12,987 downloads</p>
                </div>
              </div>
              <span className="text-lg font-bold text-gray-900">32%</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">💻</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Desktop</p>
                  <p className="text-xs text-gray-600">9,341 downloads</p>
                </div>
              </div>
              <span className="text-lg font-bold text-gray-900">23%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
