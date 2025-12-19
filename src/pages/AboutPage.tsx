import { ArrowLeft, Users, Target, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AboutPage() {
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
          <div className="text-center mb-12">
            <img
              src="/IRU APP HUB 2.png"
              alt="IRU App Hub"
              className="h-16 w-auto mx-auto mb-6"
            />
            <h1 className="text-4xl font-bold text-gray-900 mb-4">About IRU App Hub</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Your universal app store connecting you with the best applications across all platforms.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Millions of Users</h3>
              <p className="text-gray-600">
                Trusted by millions of users worldwide to discover and download their favorite applications.
              </p>
            </div>

            <div className="text-center">
              <Target className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Cross-Platform</h3>
              <p className="text-gray-600">
                Supporting Windows, macOS, Android, iOS, and Linux with seamless compatibility.
              </p>
            </div>

            <div className="text-center">
              <Award className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality Assured</h3>
              <p className="text-gray-600">
                Every app is carefully vetted to ensure security, performance, and user satisfaction.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 mb-4">
                At IRU App Hub, our mission is to democratize access to software applications by providing
                a unified platform where users can discover, download, and manage apps for any device or platform.
                We believe that great software should be accessible to everyone, regardless of their technical expertise
                or device preferences.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">What We Offer</h2>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>Curated collection of high-quality applications</li>
                <li>Seamless cross-platform compatibility</li>
                <li>Personalized recommendations based on your preferences</li>
                <li>Secure and fast download infrastructure</li>
                <li>Comprehensive user support and documentation</li>
                <li>Regular updates and new app discoveries</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Story</h2>
              <p className="text-gray-600">
                Founded in 2020, IRU App Hub emerged from the vision to create a more connected digital ecosystem.
                We recognized the fragmentation in app distribution across different platforms and set out to build
                a solution that bridges these gaps. Today, we're proud to serve a global community of users and developers,
                continuously evolving to meet the changing needs of the software landscape.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
