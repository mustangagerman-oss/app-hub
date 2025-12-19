import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function FaqPage() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: "How do I download apps from IRU App Hub?",
      answer: "Simply browse our catalog, find the app you want, and click the 'Get App' button. The app will be installed automatically to your device."
    },
    {
      question: "Are the apps safe to download?",
      answer: "Yes, all apps in our hub are thoroughly vetted for security and compatibility before being made available."
    },
    {
      question: "Can I use IRU App Hub on multiple devices?",
      answer: "Absolutely! Your account syncs across all your devices, so you can access your apps anywhere."
    },
    {
      question: "What platforms are supported?",
      answer: "We support Windows, macOS, Android, iOS, and Linux platforms."
    },
    {
      question: "How do I uninstall an app?",
      answer: "Go to your profile dashboard, find the installed app, and click the 'Uninstall' button."
    },
    {
      question: "Is there a cost to use IRU App Hub?",
      answer: "Basic browsing and downloading free apps is completely free. Premium apps may have associated costs."
    }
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
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h1>
          <p className="text-gray-600 mb-8">
            Find answers to common questions about using IRU App Hub.
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full text-left px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-medium text-gray-900">{faq.question}</h3>
                    <span className="text-gray-500">
                      {openFaq === index ? '−' : '+'}
                    </span>
                  </div>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-gray-50 rounded-lg">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">Still have questions?</h2>
            <p className="text-gray-600 mb-4">
              Can't find the answer you're looking for? Our support team is here to help.
            </p>
            <button
              onClick={() => navigate('/contact')}
              className="bg-gradient-to-r from-[#3b82f6] to-[#f97316] text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
