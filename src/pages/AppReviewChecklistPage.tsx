import { ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AppReviewChecklistPage() {
  const navigate = useNavigate();

  const sections = [
    {
      number: '1',
      title: 'Pre-Submission & Developer Verification',
      items: [
        'Developer account is registered and verified (ID / business registration if required)',
        'Valid contact details provided (email, phone, website)',
        'Developer has accepted Developer Terms & Conditions',
        'All required documents submitted (ID, company docs, tax info, etc.)',
        'Developer has no outstanding policy violations or bans on record'
      ]
    },
    {
      number: '2',
      title: 'Technical Quality & Performance',
      items: [
        'App installs and uninstalls cleanly (no leftover junk or crashes)',
        'App launches successfully on all declared platforms/devices',
        'No frequent crashes during normal use',
        'App load times are reasonable (e.g., first screen under X seconds)',
        'All main features/functions work as described',
        'App adapts well to different screen sizes/orientations',
        'No obvious memory leaks or severe battery drain',
        'Network failures handled gracefully (offline states, error messages)',
        'No visible debug menus, test data, or placeholder screens'
      ]
    },
    {
      number: '3',
      title: 'Security',
      items: [
        'No indication of malware, spyware, or keyloggers',
        'All network communication uses HTTPS/TLS (no plain HTTP for sensitive data)',
        'No hardcoded passwords, tokens, or API keys in the client app',
        'Authentication flows are implemented securely (e.g., tokens, OAuth)',
        'No attempts to root/jailbreak the device or bypass OS protections',
        "App doesn't collect sensitive credentials from other apps/services",
        'Third-party SDKs/libraries are from trusted sources and up to date'
      ]
    },
    {
      number: '4',
      title: 'Privacy & Data Protection',
      items: [
        'App provides a clear, accessible Privacy Policy (in-app + link in listing)',
        'Privacy Policy explains: data collected, purpose, sharing, retention',
        'App requests only necessary permissions (no over-collection)',
        'Sensitive permissions (camera, mic, location, contacts, etc.) have in-context explanations',
        'User can delete their account/data, or policy clearly states how',
        'Personal data is stored securely (encrypted at rest when needed)',
        'No selling or sharing of data without clear disclosure and consent',
        'App complies with relevant laws (e.g., GDPR/local data rules)'
      ]
    },
    {
      number: '5',
      title: 'Content & Behavior',
      items: [
        'App does not contain: hate speech, threats, harassment, or extremist content',
        'App does not promote illegal products or activities (according to your jurisdiction)',
        'No sexually explicit or abusive content (beyond what your policy allows)',
        'Age-restricted content is properly gated and labeled',
        'Intellectual property is respected:',
        '  • No stolen logos, names, content, or assets',
        '  • No obvious clones of existing apps\' branding',
        'If app uses User-Generated Content (UGC):',
        '  • Clear community guidelines exist',
        '  • Users can report abusive content',
        '  • Developer has moderation process to review/remove content'
      ]
    },
    {
      number: '6',
      title: 'User Experience (UX) & Transparency',
      items: [
        'App description and screenshots match actual functionality',
        'No misleading claims or false promises in title, icon, or description',
        'Navigation is reasonably clear and consistent',
        'Text is readable (font size, contrast) and UI is not broken',
        'App doesn\'t spam users with:',
        '  • Excessive notifications',
        '  • Constant ratings pop-ups',
        'Ads (if present) are:',
        '  • Clearly distinguished from normal content',
        '  • Not misleading (no fake system alerts)',
        '  • Not impossible to close',
        'No dark patterns (tricking users into actions they don\'t intend)',
        'Basic accessibility considered (labels, contrast, non-flashing)'
      ]
    },
    {
      number: '7',
      title: 'Monetization, Payments & Subscriptions',
      items: [
        'All prices (app, in-app purchases, subscriptions) are clearly shown',
        'App clearly explains what users get when they pay',
        'Any free trials are clearly labeled (duration, what happens after)',
        'Subscription renewals and cancellation process are clearly described',
        'No hidden fees or surprise charges',
        'Payments use approved payment methods (per your store rules)',
        'Virtual items, currencies, or rewards are explained and not deceptive'
      ]
    },
    {
      number: '8',
      title: 'Store Listing & Metadata',
      items: [
        'App name, logo/icon, and category are appropriate and non-misleading',
        'Short & long descriptions are clear, correct, and typo-checked',
        'At least X required screenshots are provided (and are real app UI)',
        'Promo video (if any) reflects actual app functionality',
        'Correct category and tags chosen',
        'Proper age rating assigned',
        'Supported languages, devices, OS versions are correctly specified',
        'Version number and changelog are provided'
      ]
    },
    {
      number: '9',
      title: 'Legal & Policy Compliance',
      items: [
        'Developer agreed to App Hub Terms of Service',
        'App is compatible with local laws for supported regions',
        'If app handles regulated domains (health, finance, etc.), compliance is indicated',
        'All external services (APIs, content, data sources) are used according to their licenses',
        'App adheres to store policies on:',
        '  • Gambling',
        '  • Alcohol / Tobacco / Drugs',
        '  • Political content (if applicable)'
      ]
    },
    {
      number: '10',
      title: 'Post-Approval & Maintenance',
      items: [
        'Developer has provided support contact (email/form)',
        'Bug reporting channel is available for users',
        'Developer commits to update/maintain app (security, compatibility)',
        'Clear policy on how major changes (features, monetization) will be communicated',
        'Process in place for suspending/removing the app if future violations occur'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Apps
        </button>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">App Review Checklist</h1>
          <p className="text-gray-600 mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-start">
            <AlertCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
            <p className="text-blue-800">
              This comprehensive checklist helps ensure that apps submitted to IRU App Hub meet our quality, security, and user experience standards. Developers should review all items before submission.
            </p>
          </div>

          <div className="space-y-12">
            {sections.map((section) => (
              <section key={section.number} className="border-l-4 border-blue-500 pl-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <span className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-500 text-white font-bold">
                      {section.number}
                    </span>
                  </div>
                  <div className="ml-4 flex-grow">
                    <h2 className="text-2xl font-semibold text-gray-900 mb-4">{section.title}</h2>
                    <ul className="space-y-3">
                      {section.items.map((item, idx) => (
                        <li key={idx} className="flex items-start">
                          <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className={`text-gray-700 ${item.startsWith('  •') ? 'ml-4 text-sm' : ''}`}>
                            {item.replace('  • ', '')}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            ))}
          </div>

          <div className="mt-12 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Submission Guidelines</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span>Review this checklist thoroughly before submitting your app</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span>Address all applicable items based on your app's functionality</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span>Test your app thoroughly on all declared platforms and devices</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span>Ensure all documentation (privacy policy, terms, etc.) is clear and accessible</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <span>Contact our support team if you have questions about any requirement</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 p-6 bg-green-50 rounded-lg border border-green-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Why These Standards Matter</h3>
            <p className="text-gray-700 mb-4">
              Our app review standards ensure that every app on IRU App Hub is:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="font-semibold text-green-600 mr-3">✓</span>
                <span><strong>Safe & Secure:</strong> Protecting user data and device security</span>
              </li>
              <li className="flex items-start">
                <span className="font-semibold text-green-600 mr-3">✓</span>
                <span><strong>High Quality:</strong> Delivering reliable, performant experiences</span>
              </li>
              <li className="flex items-start">
                <span className="font-semibold text-green-600 mr-3">✓</span>
                <span><strong>Transparent:</strong> Honest descriptions and clear functionality</span>
              </li>
              <li className="flex items-start">
                <span className="font-semibold text-green-600 mr-3">✓</span>
                <span><strong>Fair & Ethical:</strong> Treating users fairly without deception</span>
              </li>
            </ul>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Need Help?</h3>
            <p className="text-gray-700 mb-4">
              If you have questions about these requirements or need clarification on specific items:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                onClick={() => navigate('/contact')}
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Contact Support
              </button>
              <button
                onClick={() => navigate('/faq')}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                View FAQs
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
