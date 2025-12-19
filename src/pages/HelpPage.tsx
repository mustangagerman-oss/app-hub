import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function HelpPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Apps
        </button>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Help Center</h1>
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Getting Started</h2>
              <p className="text-gray-600 mb-4">
                Welcome to IRU App Hub! Here's how to get started with downloading and managing your apps.
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Browse apps by category or search for specific applications</li>
                <li>Click "Get App" to install applications to your device</li>
                <li>Manage your installed apps from your profile dashboard</li>
                <li>Filter apps by platform compatibility</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Troubleshooting</h2>
              <p className="text-gray-600 mb-4">
                Having issues with downloads or installations? Here are some common solutions:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Ensure you have sufficient storage space</li>
                <li>Check your internet connection</li>
                <li>Verify platform compatibility</li>
                <li>Try refreshing the page and attempting again</li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Contact Support</h2>
              <p className="text-gray-600">
                Still need help? Our support team is here to assist you. Visit our Contact page for more information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
