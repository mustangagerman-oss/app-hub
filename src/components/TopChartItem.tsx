import { Star, TrendingUp, Download } from 'lucide-react';

interface TopChartItemProps {
  rank: number;
  app: {
    name: string;
    category: string;
    rating: number;
    downloads: string;
    icon: string;
    trend: 'up' | 'down' | 'stable';
  };
}

export default function TopChartItem({ rank, app }: TopChartItemProps) {
  const getRankColor = () => {
    if (rank === 1) return 'from-amber-400 to-amber-600';
    if (rank === 2) return 'from-slate-300 to-slate-500';
    if (rank === 3) return 'from-orange-400 to-orange-600';
    return 'from-blue-500 to-blue-600';
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-4 flex items-center space-x-4 group">
      <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br ${getRankColor()} flex items-center justify-center text-white font-bold text-xl shadow-lg`}>
        {rank}
      </div>

      <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-2 shadow-md">
        <img
          src={app.icon}
          alt={app.name}
          className="w-full h-full object-contain"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2">
          <h4 className="font-bold text-gray-900 truncate">{app.name}</h4>
          {app.trend === 'up' && (
            <TrendingUp className="h-4 w-4 text-green-500 flex-shrink-0" />
          )}
        </div>
        <p className="text-sm text-gray-500">{app.category}</p>
        <div className="flex items-center space-x-3 mt-1">
          <div className="flex items-center space-x-1">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="text-xs font-semibold text-gray-700">{app.rating}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Download className="h-3 w-3 text-gray-400" />
            <span className="text-xs text-gray-600">{app.downloads}</span>
          </div>
        </div>
      </div>

      <button className="flex-shrink-0 bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white px-4 py-2 rounded-full text-sm font-semibold hover:shadow-lg transform group-hover:scale-105 transition-all duration-200">
        Get
      </button>
    </div>
  );
}
