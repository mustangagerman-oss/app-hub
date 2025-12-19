import { Package, ShoppingCart, Clock, CheckCircle } from 'lucide-react';
import { useAuth } from '../../contexts/useAuth';

export default function UserDashboard() {
  const { user } = useAuth();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const stats = [
    {
      icon: Package,
      label: 'Installed Apps',
      value: user?.installedApps || 0,
      color: 'from-[#3B8FCC] to-[#2B7AB8]',
      iconBg: 'bg-blue-100',
      iconColor: 'text-[#3B8FCC]',
    },
    {
      icon: ShoppingCart,
      label: 'Purchases',
      value: user?.purchases || 0,
      color: 'from-[#F59E42] to-[#E5892F]',
      iconBg: 'bg-orange-100',
      iconColor: 'text-[#F59E42]',
    },
    {
      icon: Clock,
      label: 'Last Login',
      value: user?.lastLogin ? formatDate(user.lastLogin) : 'N/A',
      color: 'from-green-500 to-green-600',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-[#3B8FCC] to-[#2B7AB8] rounded-xl p-8 text-white shadow-lg">
        <h2 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h2>
        <p className="text-blue-100">Here's what's happening with your account today.</p>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-green-100 rounded-lg">
            <CheckCircle className="text-green-600" size={24} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Account Status</h3>
            <p className="text-sm text-gray-600">Your account is in good standing</p>
          </div>
        </div>
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-green-700 font-medium">{user?.accountStatus}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.iconBg}`}>
                  <Icon className={stat.iconColor} size={24} />
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-[#3B8FCC] hover:bg-blue-50 transition-all duration-200">
            <Package className="text-[#3B8FCC]" size={20} />
            <span className="font-medium text-gray-700">Browse Apps</span>
          </button>
          <button className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg hover:border-[#F59E42] hover:bg-orange-50 transition-all duration-200">
            <ShoppingCart className="text-[#F59E42]" size={20} />
            <span className="font-medium text-gray-700">View Purchases</span>
          </button>
        </div>
      </div>
    </div>
  );
}
