import { useState } from 'react';
import { LogIn, Settings, User, Shield, Clock, MapPin } from 'lucide-react';

interface ActivityLog {
  id: string;
  type: 'login' | 'profile' | 'security' | 'settings';
  action: string;
  timestamp: string;
  location: string;
  device: string;
}

const activityIcons = {
  login: LogIn,
  profile: User,
  security: Shield,
  settings: Settings,
};

const activityColors = {
  login: 'bg-blue-100 text-[#3B8FCC]',
  profile: 'bg-green-100 text-green-600',
  security: 'bg-orange-100 text-[#F59E42]',
  settings: 'bg-purple-100 text-purple-600',
};

export default function UserActivity() {
  const [filter, setFilter] = useState<string>('all');

  const [activities] = useState<ActivityLog[]>([
    {
      id: '1',
      type: 'login',
      action: 'Logged in to your account',
      timestamp: new Date().toISOString(),
      location: 'New York, USA',
      device: 'Chrome on Windows',
    },
    {
      id: '2',
      type: 'profile',
      action: 'Updated profile information',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      location: 'New York, USA',
      device: 'Chrome on Windows',
    },
    {
      id: '3',
      type: 'security',
      action: 'Changed account password',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      location: 'New York, USA',
      device: 'Safari on iPhone',
    },
    {
      id: '4',
      type: 'login',
      action: 'Logged in to your account',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      location: 'Brooklyn, USA',
      device: 'Safari on iPhone',
    },
    {
      id: '5',
      type: 'settings',
      action: 'Updated notification preferences',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      location: 'New York, USA',
      device: 'Chrome on Windows',
    },
    {
      id: '6',
      type: 'login',
      action: 'Logged in to your account',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      location: 'New York, USA',
      device: 'Chrome on Windows',
    },
  ]);

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;

    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const filteredActivities =
    filter === 'all' ? activities : activities.filter((a) => a.type === filter);

  const filterButtons = [
    { id: 'all', label: 'All Activity' },
    { id: 'login', label: 'Logins' },
    { id: 'profile', label: 'Profile' },
    { id: 'security', label: 'Security' },
    { id: 'settings', label: 'Settings' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Activity Log</h2>
        <p className="text-gray-600 text-sm mb-6">
          Track all account actions and login history
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {filterButtons.map((button) => (
            <button
              key={button.id}
              onClick={() => setFilter(button.id)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                filter === button.id
                  ? 'bg-gradient-to-r from-[#3B8FCC] to-[#2B7AB8] text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {button.label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredActivities.map((activity) => {
            const Icon = activityIcons[activity.type];
            const colorClass = activityColors[activity.type];

            return (
              <div
                key={activity.id}
                className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:border-[#3B8FCC] hover:shadow-md transition-all duration-200"
              >
                <div className={`p-3 rounded-lg ${colorClass} flex-shrink-0`}>
                  <Icon size={24} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-800 mb-1">{activity.action}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{formatTimestamp(activity.timestamp)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      <span>{activity.location}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">{activity.device}</p>
                </div>
              </div>
            );
          })}
        </div>

        {filteredActivities.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No activities found for this filter</p>
          </div>
        )}
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-orange-50 rounded-xl p-6 border border-blue-100">
        <div className="flex items-start gap-3">
          <Shield className="text-[#3B8FCC] flex-shrink-0" size={24} />
          <div>
            <h3 className="font-semibold text-gray-800 mb-2">Security Tip</h3>
            <p className="text-gray-600 text-sm">
              Regularly review your account activity to ensure all actions were performed by you.
              If you notice any suspicious activity, change your password immediately.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
