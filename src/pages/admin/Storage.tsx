import { HardDrive, Database, Server, Package } from 'lucide-react';
import { mockDevelopers } from '../../data/mockData for admin';

const Storage = () => {
  const totalStorage = 1000;
  const usedStorage = 842;
  const usagePercentage = (usedStorage / totalStorage) * 100;

  const storageByType = [
    { type: 'Apps', size: 654, percentage: 77.7, color: 'from-[#3B9FD8] to-[#2B7FB8]' },
    { type: 'User Data', size: 123, percentage: 14.6, color: 'from-[#F59E42] to-[#E67E22]' },
    { type: 'Media', size: 45, percentage: 5.3, color: 'from-green-500 to-green-600' },
    { type: 'Other', size: 20, percentage: 2.4, color: 'from-gray-400 to-gray-500' },
  ];

  const developersWithStorage = mockDevelopers.map((dev) => ({
    ...dev,
    storageUsed: Math.floor(Math.random() * 200) + 50,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Storage Management</h1>
        <p className="text-gray-600 mt-1">Monitor and manage platform storage usage</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Storage', value: '1 TB', icon: HardDrive, color: 'from-[#3B9FD8] to-[#2B7FB8]' },
          { label: 'Used Storage', value: `${usedStorage} GB`, icon: Database, color: 'from-[#F59E42] to-[#E67E22]' },
          {
            label: 'Available',
            value: `${totalStorage - usedStorage} GB`,
            icon: Server,
            color: 'from-green-500 to-green-600',
          },
          {
            label: 'Total Apps',
            value: '1,245',
            icon: Package,
            color: 'from-[#3B9FD8] to-[#F59E42]',
          },
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon size={24} className="text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Overall Storage Usage</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">
              {usedStorage} GB of {totalStorage} GB used
            </span>
            <span className="text-sm font-semibold text-gray-900">{usagePercentage.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-gradient-to-r from-[#3B9FD8] to-[#F59E42] h-4 rounded-full transition-all"
              style={{ width: `${usagePercentage}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Storage by Type</h2>
          <div className="space-y-4">
            {storageByType.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{item.type}</span>
                  <span className="text-sm text-gray-500">
                    {item.size} GB ({item.percentage.toFixed(1)}%)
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

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Storage Growth Trend</h2>
          <div className="h-48 flex items-end justify-between gap-2">
            {[45, 52, 58, 65, 72, 78, 85, 88, 92, 95, 98, 100].map((height, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-[#3B9FD8] to-[#2B7FB8] rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                  style={{ height: `${height * 1.6}px` }}
                  title={`Month ${index + 1}: ${(height * 8.42).toFixed(0)} GB`}
                ></div>
                <span className="text-xs text-gray-400">{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Storage Usage by Developer</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Developer
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Apps
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Storage Used
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Usage
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {developersWithStorage
                .sort((a, b) => b.storageUsed - a.storageUsed)
                .map((developer) => (
                  <tr key={developer.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#3B9FD8] to-[#F59E42] flex items-center justify-center text-white font-semibold">
                          {developer.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{developer.name}</p>
                          <p className="text-sm text-gray-500">{developer.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-gray-900">{developer.apps}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-gray-900">{developer.storageUsed} GB</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 max-w-xs">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-[#3B9FD8] to-[#F59E42] h-2 rounded-full transition-all"
                              style={{ width: `${(developer.storageUsed / 200) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                        <span className="text-sm text-gray-500 w-12">
                          {((developer.storageUsed / 200) * 100).toFixed(0)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Storage;
