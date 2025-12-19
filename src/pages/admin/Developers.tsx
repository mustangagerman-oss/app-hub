import { useState } from 'react';
import { CheckCircle, XCircle, Mail, MoreVertical, Shield, Ban } from 'lucide-react';
import { mockDevelopers, type Developer } from '../../data/mockData for admin';

const Developers = () => {
  const [developers, setDevelopers] = useState<Developer[]>(mockDevelopers);

  const handleVerify = (id: string) => {
    setDevelopers(developers.map((dev) => (dev.id === id ? { ...dev, verified: true } : dev)));
  };

  const handleSuspend = (id: string) => {
    setDevelopers(developers.map((dev) => (dev.id === id ? { ...dev, suspended: !dev.suspended } : dev)));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Developers</h1>
          <p className="text-gray-600 mt-1">Manage developer accounts and verifications</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            Export
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-[#3B9FD8] to-[#2B7FB8] text-white rounded-lg hover:opacity-90 transition-opacity">
            Add Developer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Developers</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{developers.length}</p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#3B9FD8] to-[#2B7FB8] flex items-center justify-center">
              <Shield size={24} className="text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Verified</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {developers.filter((d) => d.verified).length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
              <CheckCircle size={24} className="text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Suspended</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {developers.filter((d) => d.suspended).length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center">
              <Ban size={24} className="text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Developer
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Apps
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Total Downloads
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Joined Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {developers.map((developer) => (
                <tr key={developer.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#3B9FD8] to-[#F59E42] flex items-center justify-center text-white font-semibold">
                        {developer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{developer.name}</p>
                        <p className="text-sm text-gray-500 flex items-center gap-1">
                          <Mail size={14} />
                          {developer.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      {developer.verified && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700 w-fit">
                          <CheckCircle size={12} />
                          Verified
                        </span>
                      )}
                      {!developer.verified && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700 w-fit">
                          <XCircle size={12} />
                          Unverified
                        </span>
                      )}
                      {developer.suspended && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700 w-fit">
                          <Ban size={12} />
                          Suspended
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-900">{developer.apps}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-900">{developer.totalDownloads.toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-500">{developer.joinedDate}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {!developer.verified && (
                        <button
                          onClick={() => handleVerify(developer.id)}
                          className="px-3 py-1.5 text-xs font-medium text-green-700 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                        >
                          Verify
                        </button>
                      )}
                      <button
                        onClick={() => handleSuspend(developer.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                          developer.suspended
                            ? 'text-[#3B9FD8] bg-blue-50 hover:bg-blue-100'
                            : 'text-red-700 bg-red-50 hover:bg-red-100'
                        }`}
                      >
                        {developer.suspended ? 'Unsuspend' : 'Suspend'}
                      </button>
                      <button className="p-1.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors">
                        <MoreVertical size={18} />
                      </button>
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

export default Developers;
