import { FolderTree, Plus, Edit2, Trash2 } from 'lucide-react';
import { mockCategories } from '../../data/mockData for admin';

const Categories = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
          <p className="text-gray-600 mt-1">Manage app categories and classifications</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#3B9FD8] to-[#2B7FB8] text-white rounded-lg hover:opacity-90 transition-opacity">
          <Plus size={20} />
          <span>Add Category</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCategories.map((category) => (
          <div
            key={category.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#3B9FD8] to-[#F59E42] flex items-center justify-center">
                  <FolderTree size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{category.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{category.appsCount} apps</p>
                </div>
              </div>
              <div className="flex gap-1">
                <button className="p-1.5 text-gray-600 hover:text-[#3B9FD8] hover:bg-blue-50 rounded transition-colors">
                  <Edit2 size={16} />
                </button>
                <button className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
