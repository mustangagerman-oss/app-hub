import { useState } from 'react';
import { Search, Eye, RotateCcw, Trash2, Download } from 'lucide-react';

interface AppVersion {
  id: string;
  appName: string;
  version: string;
  uploadDate: string;
  status: 'active' | 'inactive' | 'pending';
  downloads: number;
  size: string;
}

function VersionHistory() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const [apps] = useState<AppVersion[]>([
    {
      id: '1',
      appName: 'TaskManager Pro',
      version: '2.5.0',
      uploadDate: '2024-12-10',
      status: 'active',
      downloads: 15420,
      size: '25.4 MB',
    },
    {
      id: '2',
      appName: 'TaskManager Pro',
      version: '2.4.1',
      uploadDate: '2024-11-28',
      status: 'inactive',
      downloads: 12340,
      size: '24.8 MB',
    },
    {
      id: '3',
      appName: 'CodeEditor Plus',
      version: '1.8.3',
      uploadDate: '2024-12-05',
      status: 'active',
      downloads: 8920,
      size: '48.2 MB',
    },
    {
      id: '4',
      appName: 'MediaPlayer X',
      version: '3.2.0',
      uploadDate: '2024-12-01',
      status: 'pending',
      downloads: 0,
      size: '62.1 MB',
    },
    {
      id: '5',
      appName: 'CodeEditor Plus',
      version: '1.7.9',
      uploadDate: '2024-11-15',
      status: 'inactive',
      downloads: 7654,
      size: '47.5 MB',
    },
  ]);

  const filteredApps = apps.filter((app) => {
    const matchesSearch =
      app.appName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.version.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleView = (id: string) => {
    alert(`Viewing app ${id}`);
  };

  const handleRollback = (id: string) => {
    if (confirm('Are you sure you want to rollback to this version?')) {
      alert(`Rolled back to app ${id}`);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this version?')) {
      alert(`Deleted app ${id}`);
    }
  };

  const handleDownload = (id: string) => {
    alert(`Downloading app ${id}`);
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Version History</h1>
        <p className="text-gray-600">
          Manage all your app versions, view details, and perform actions
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-4 md:p-6 border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1 md:max-w-md">
              <div className="relative">
                <Search
                  size={20}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  placeholder="Search apps or versions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full md:w-auto px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  App Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Version
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Upload Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Downloads
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Size
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredApps.map((app) => (
                <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-gray-900">{app.appName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700">{app.version}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700">{app.uploadDate}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                        app.status
                      )}`}
                    >
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700">
                      {app.downloads.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-700">{app.size}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleView(app.id)}
                        className="text-blue-600 hover:text-blue-800 transition-colors"
                        title="View"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        onClick={() => handleDownload(app.id)}
                        className="text-green-600 hover:text-green-800 transition-colors"
                        title="Download"
                      >
                        <Download size={18} />
                      </button>
                      <button
                        onClick={() => handleRollback(app.id)}
                        className="text-orange-600 hover:text-orange-800 transition-colors"
                        title="Rollback"
                      >
                        <RotateCcw size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(app.id)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredApps.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No apps found matching your criteria</p>
            </div>
          )}
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden divide-y divide-gray-200">
          {filteredApps.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No apps found matching your criteria</p>
            </div>
          ) : (
            filteredApps.map((app) => (
              <div key={app.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-gray-900">{app.appName}</h3>
                      <p className="text-sm text-gray-500">v{app.version}</p>
                    </div>
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                        app.status
                      )}`}
                    >
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <p className="text-gray-500">Upload Date</p>
                      <p className="font-medium text-gray-900">{app.uploadDate}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Size</p>
                      <p className="font-medium text-gray-900">{app.size}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Downloads</p>
                      <p className="font-medium text-gray-900">
                        {app.downloads.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2 border-t border-gray-200">
                    <button
                      onClick={() => handleView(app.id)}
                      className="flex-1 flex items-center justify-center gap-1 py-2 text-blue-600 hover:bg-blue-50 rounded transition-colors text-sm font-medium"
                      title="View"
                    >
                      <Eye size={16} />
                      <span className="hidden xs:inline">View</span>
                    </button>
                    <button
                      onClick={() => handleDownload(app.id)}
                      className="flex-1 flex items-center justify-center gap-1 py-2 text-green-600 hover:bg-green-50 rounded transition-colors text-sm font-medium"
                      title="Download"
                    >
                      <Download size={16} />
                      <span className="hidden xs:inline">Download</span>
                    </button>
                    <button
                      onClick={() => handleRollback(app.id)}
                      className="flex-1 flex items-center justify-center gap-1 py-2 text-orange-600 hover:bg-orange-50 rounded transition-colors text-sm font-medium"
                      title="Rollback"
                    >
                      <RotateCcw size={16} />
                      <span className="hidden xs:inline">Rollback</span>
                    </button>
                    <button
                      onClick={() => handleDelete(app.id)}
                      className="flex-1 flex items-center justify-center gap-1 py-2 text-red-600 hover:bg-red-50 rounded transition-colors text-sm font-medium"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                      <span className="hidden xs:inline">Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default VersionHistory;
