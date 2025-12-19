import { ArrowLeft, Download, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PressPage() {
  const navigate = useNavigate();

  const pressReleases = [
    {
      title: "IRU App Hub Reaches 10 Million Downloads Milestone",
      date: "January 15, 2025",
      summary: "Celebrating a major milestone as our platform reaches 10 million app downloads worldwide."
    },
    {
      title: "New Cross-Platform Compatibility Features Announced",
      date: "December 20, 2024",
      summary: "Introducing enhanced compatibility features for seamless app experiences across all devices."
    },
    {
      title: "Partnership with Leading Tech Companies",
      date: "November 10, 2024",
      summary: "Announcing strategic partnerships to expand our app ecosystem and developer tools."
    }
  ];

  const mediaKit = [
    { name: "Company Logo (PNG)", size: "2.3 MB" },
    { name: "Brand Guidelines (PDF)", size: "5.1 MB" },
    { name: "High-Resolution Images (ZIP)", size: "15.7 MB" },
    { name: "Press Kit (PDF)", size: "8.4 MB" }
  ];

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
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Press Center</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Latest news, press releases, and media resources from IRU App Hub.
            </p>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Press Releases</h2>
            <div className="space-y-6">
              {pressReleases.map((release, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6 hover:border-blue-300 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-gray-900">{release.title}</h3>
                    <span className="text-sm text-gray-500">{release.date}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{release.summary}</p>
                  <button className="text-blue-600 hover:text-blue-800 font-medium transition-colors flex items-center">
                    Read Full Release
                    <ExternalLink className="h-4 w-4 ml-1" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Media Kit</h2>
            <p className="text-gray-600 mb-6">
              Download our official logos, brand guidelines, and press materials for your publications.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mediaKit.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900">{item.name}</h4>
                    <p className="text-sm text-gray-500">{item.size}</p>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800 transition-colors">
                    <Download className="h-5 w-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">Media Inquiries</h2>
            <p className="text-gray-600 mb-4">
              For press inquiries, interviews, or media requests, please contact our press team.
            </p>
            <div className="space-y-2">
              <p className="text-gray-600">
                <strong>Email:</strong> press@iruapphub.com
              </p>
              <p className="text-gray-600">
                <strong>Phone:</strong> 1-800-PRESS-IRU
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
