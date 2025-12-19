import { useNavigate } from 'react-router-dom';
import { Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  const navigate = useNavigate();
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <img
                src="/IRU APP HUB 2.png"
                alt="IRU App Hub"
                className="h-10 w-auto mr-4"
              />
              <h3 className="text-white font-bold text-lg">IRU App Hub</h3>
            </div>

            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/irubusinessgroup?igsh=Y2s1N25qY2xzM2Zu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-400 hover:text-pink-300 transition-colors"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a
                href="https://x.com/IRUBUSINESSES?t=QHreTJ4D1GtZfix4tQIpyw&s=09"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                <Twitter className="h-6 w-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/iru-business-group-571ba3334?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-500 transition-colors"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="https://www.youtube.com/@IRUTV-2060"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-500 hover:text-red-400 transition-colors"
              >
                <Youtube className="h-6 w-6" />
              </a>
            </div>
            <p className="text-sm text-gray-400 mt-3 italic">
              "Innovation at your fingertips – stay connected with IRU App Hub."
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Platforms</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/windows')}
              >
                Windows
              </li>
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/macos')}
              >
                macOS
              </li>
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/android')}
              >
                Android
              </li>
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/ios')}
              >
                iOS
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/help')}
              >
                Help Center
              </li>
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/contact')}
              >
                Contact Us
              </li>
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/faq')}
              >
                FAQs
              </li>
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/privacy')}
              >
                Privacy Policy
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/about')}
              >
                About Us
              </li>
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/features')}
              >
                Features
              </li>
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/pricing')}
              >
                Pricing
              </li>
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/partners')}
              >
                Partners
              </li>
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/testimonials')}
              >
                Testimonials
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Standards</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/standards')}
              >
                App Standards
              </li>
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/developer-guidelines')}
              >
                Developer Guidelines
              </li>
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/app-review-checklist')}
              >
                App Review Checklist
              </li>
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/app-approval-checklist')}
              >
                App Approval Checklist
              </li>
              <li
                className="hover:text-white cursor-pointer transition-colors"
                onClick={() => navigate('/policies')}
              >
                Store Policies
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="text-center text-sm text-gray-400 mb-6">
            <p>&copy; 2025 IRU App Hub. All rights reserved.</p>
            <p className="mt-2">
              Website built with love by{' '}
              <a
                href="http://www.irubusinessgroup.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 transition-colors"
              >
                IRU Business Group
              </a>
            </p>
          </div>


        </div>
      </div>
    </footer>
  );
}
