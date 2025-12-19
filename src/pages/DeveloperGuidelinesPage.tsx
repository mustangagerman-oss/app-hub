import { ArrowLeft, AlertCircle, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function DeveloperGuidelinesPage() {
  const navigate = useNavigate();

  const sections = [
    {
      number: '1',
      title: 'Introduction',
      content: `These Developer Guidelines ("Guidelines") set out the rules and standards that all developers must follow to publish and maintain applications ("Apps") on the IRU App Hub ("the Store").

By creating a developer account, submitting an App, or maintaining an App on the Store, you agree to comply with these Guidelines, the IRU App Hub Terms of Service, and all applicable laws and regulations.

These Guidelines may be updated from time to time. Developers are responsible for reviewing and complying with the latest version.`
    },
    {
      number: '2',
      title: 'Scope and Definitions',
      subsections: [
        {
          title: 'Key Definitions',
          items: [
            'Developer: Any individual or organization that submits Apps to the Store.',
            'App: Any software application, integration, plugin, or digital service listed on the Store.',
            'User: Any individual or entity that accesses, installs, or uses an App through the Store.',
            'Store: The IRU App Hub platform where Apps are listed, discovered, and accessed.'
          ]
        },
        {
          title: 'Scope',
          items: [
            'All Apps listed on the Store.',
            'All metadata (description, screenshots, pricing info).',
            'All updates and new versions of existing Apps.'
          ]
        }
      ]
    },
    {
      number: '3',
      title: 'Developer Eligibility & Registration',
      subsections: [
        {
          title: 'Requirements',
          items: [
            'Create a developer account with accurate and complete information (legal name, business name, email, country, etc.)',
            'Maintain an active and monitored contact email',
            'Provide business & identity verification if requested',
            'Provide tax and billing information where necessary for paid Apps',
            'Ensure you are legally allowed to develop and distribute software in your jurisdiction',
            'Agree not to use the Store for any illegal or fraudulent activity'
          ]
        }
      ]
    },
    {
      number: '4',
      title: 'App Submission Requirements',
      subsections: [
        {
          title: 'App Information',
          items: [
            'App name and short name (if applicable)',
            'App category (e.g., Productivity, Finance, Health)',
            'Clear, concise description of features and benefits',
            'At least one icon/logo in the required format and size',
            'Screenshots and/or demo media that accurately reflect the current version'
          ]
        },
        {
          title: 'Technical Details',
          items: [
            'Supported platforms, OS versions, and devices',
            'Required permissions and justification for each (e.g., camera, location)',
            'Version number and changelog for updates'
          ]
        },
        {
          title: 'Legal Documentation',
          items: [
            'Link to a public Privacy Policy',
            'Link to Terms of Use or End User License Agreement (EULA) if applicable',
            'Contact details for support (email and/or support page)'
          ]
        },
        {
          title: 'Monetization',
          items: [
            'Clear information on pricing (free, freemium, paid)',
            'Details on in-app purchases, subscriptions, or usage-based billing'
          ]
        }
      ]
    },
    {
      number: '5',
      title: 'Technical & Quality Standards',
      subsections: [
        {
          title: 'Stability & Performance',
          items: [
            'App must not crash frequently or freeze',
            'Reasonable loading times and responsiveness',
            'No incomplete features or placeholder screens in production builds'
          ]
        },
        {
          title: 'Platform Compatibility',
          items: [
            'App must function correctly on all declared supported platforms and versions',
            'App must use approved APIs and avoid restricted/undocumented system calls'
          ]
        },
        {
          title: 'Resource Usage',
          items: [
            'Efficient use of CPU, memory, battery, and network',
            'No hidden background operations that degrade user experience unnecessarily'
          ]
        },
        {
          title: 'Testing',
          items: [
            'Developers must test the App thoroughly before submission',
            'Critical bugs and issues reported by users must be addressed promptly'
          ]
        }
      ]
    },
    {
      number: '6',
      title: 'Privacy & Data Protection',
      subsections: [
        {
          title: 'Privacy Policy',
          items: [
            'Every App must have a clear, accessible Privacy Policy',
            'It must state what data is collected, how it is used, how it is stored, and who it is shared with'
          ]
        },
        {
          title: 'Data Minimization',
          items: [
            'Collect only data that is necessary for the App\'s core functionality',
            'Do not request permissions that are not directly required'
          ]
        },
        {
          title: 'User Consent',
          items: [
            'Obtain explicit consent before accessing sensitive data (e.g., location, contacts, camera, microphone)',
            'Inform users when their data is used for analytics, advertising, or third-party services'
          ]
        },
        {
          title: 'User Control',
          items: [
            'Provide users with a way to request deletion of their data or account',
            'Respect user requests within a reasonable time'
          ]
        },
        {
          title: 'Data Security',
          items: [
            'Use secure protocols (e.g., HTTPS/TLS) for all data transmission',
            'Do not store passwords or sensitive credentials in plain text',
            'Use token-based authentication and secure storage mechanisms'
          ]
        }
      ]
    },
    {
      number: '7',
      title: 'Security Requirements',
      subsections: [
        {
          title: 'Prohibited Behavior',
          items: [
            'No malware, spyware, ransomware, or hidden malicious functionality',
            'No unauthorized access to system functions, user data, or other Apps'
          ]
        },
        {
          title: 'Credentials & Keys',
          items: [
            'Do not hardcode API keys, passwords, or secrets in publicly accessible code',
            'Use secure key management and environment variables where possible'
          ]
        },
        {
          title: 'Vulnerabilities',
          items: [
            'Developers must promptly fix security vulnerabilities once discovered or reported',
            'Failure to address critical security issues may result in App suspension or removal'
          ]
        }
      ]
    },
    {
      number: '8',
      title: 'Content & Conduct Guidelines',
      subsections: [
        {
          title: 'Prohibited Content',
          items: [
            'Hate speech, discrimination, or harassment',
            'Violence, terrorism, or criminal activities',
            'Sexual exploitation, including child sexual abuse material',
            'Illegal drugs, weapons, or other prohibited goods/services (subject to local law)'
          ]
        },
        {
          title: 'Restricted Content',
          items: [
            'Content such as gambling, dating, or mature themes must be clearly labeled and age-appropriate',
            'Implement age gates or verification where necessary'
          ]
        },
        {
          title: 'Intellectual Property',
          items: [
            'Do not use copyrighted material, trademarks, or logos without permission',
            'No cloning of other Apps\' branding or design in a misleading way',
            'Respect third-party licenses for libraries, SDKs, and media assets'
          ]
        },
        {
          title: 'User-Generated Content (UGC)',
          items: [
            'Provide tools to report, block, or remove abusive content',
            'Have clear community guidelines',
            'Respond to valid reports within a reasonable timeframe'
          ]
        }
      ]
    },
    {
      number: '9',
      title: 'User Experience & Accessibility',
      subsections: [
        {
          title: 'Honest Representation',
          items: [
            'App listing (name, description, screenshots) must accurately reflect the App',
            'No misleading or exaggerated claims'
          ]
        },
        {
          title: 'Advertising',
          items: [
            'Ads must be clearly distinguishable from App content',
            'No deceptive ads that mimic system notifications or UI',
            'No ads that block the user from using core features without a clear way to close'
          ]
        },
        {
          title: 'Dark Patterns',
          items: [
            'Do not use manipulative UI to force subscriptions, purchases, or data sharing',
            'Users should be able to easily cancel subscriptions or close offers'
          ]
        },
        {
          title: 'Accessibility',
          items: [
            'Use readable fonts and sufficient color contrast',
            'Avoid flashing content that may cause discomfort or harm',
            'Where possible, support accessibility features (e.g., screen readers)'
          ]
        }
      ]
    },
    {
      number: '10',
      title: 'Monetization & Payments',
      subsections: [
        {
          title: 'Transparency',
          items: [
            'Clearly disclose pricing before any purchase or subscription',
            'Explain what features are free vs paid'
          ]
        },
        {
          title: 'Subscriptions',
          items: [
            'Clearly state billing frequency, renewal terms, and cancellation process',
            'Do not hide or obscure subscription cancellation options'
          ]
        },
        {
          title: 'Refunds',
          items: [
            'Comply with refund rules outlined by IRU App Hub and applicable law',
            'Provide clear support channels for billing issues'
          ]
        },
        {
          title: 'Prohibited Monetization Practices',
          items: [
            'No unauthorized payment processing outside approved methods',
            'No fraudulent transactions or fake "limited time" pressures that are not genuine'
          ]
        }
      ]
    },
    {
      number: '11',
      title: 'Third-Party Services & SDKs',
      subsections: [
        {
          title: 'Requirements',
          items: [
            'Inform users in the Privacy Policy which third parties are used and for what purpose',
            'Ensure those services comply with applicable data protection and privacy laws',
            'Ensure SDKs are kept up to date and do not introduce security or privacy risks'
          ]
        }
      ]
    },
    {
      number: '12',
      title: 'Review & Approval Process',
      subsections: [
        {
          title: 'Process',
          items: [
            'All Apps must pass the IRU App Hub review process before publication',
            'Review will assess technical quality, security, content, and compliance with these Guidelines'
          ]
        },
        {
          title: 'Rejections & Resubmission',
          items: [
            'If an App is rejected, the Developer will receive a brief explanation',
            'The Developer may correct issues and resubmit',
            'Resubmitted Apps should clearly state what has changed or been fixed'
          ]
        }
      ]
    },
    {
      number: '13',
      title: 'Updates, Maintenance & Support',
      subsections: [
        {
          title: 'Requirements',
          items: [
            'Updates must be tested and stable',
            'Update descriptions must clearly describe changes or fixes',
            'Where possible, avoid breaking existing users or data',
            'Provide migration paths for significant changes'
          ]
        },
        {
          title: 'Support',
          items: [
            'Provide users with a working support email and/or help page',
            'Respond to user issues and bug reports within a reasonable timeframe',
            'Apps that are no longer maintained and contain serious bugs or security issues may be removed'
          ]
        }
      ]
    },
    {
      number: '14',
      title: 'Data, Logs & Analytics',
      subsections: [
        {
          title: 'Best Practices',
          items: [
            'Collect only analytics data that is necessary to improve the App and user experience',
            'Where required by law, obtain consent for analytics and tracking',
            'System and error logs should not store sensitive personal data unnecessarily',
            'Ensure logs are protected and retained only for as long as needed'
          ]
        }
      ]
    },
    {
      number: '15',
      title: 'Policy Violations & Enforcement',
      subsections: [
        {
          title: 'Enforcement Actions',
          items: [
            'Warning notice to the Developer with a request to fix issues',
            'Temporary suspension of the App from the Store',
            'Permanent removal of the App',
            'Suspension or termination of the Developer\'s account in severe or repeated cases'
          ]
        },
        {
          title: 'Reasons for Enforcement',
          items: [
            'Security vulnerabilities not addressed in a timely manner',
            'Repeated user complaints about fraud, abuse, or privacy violations',
            'Distribution of prohibited content or serious legal violations'
          ]
        }
      ]
    },
    {
      number: '16',
      title: 'Contact & Support',
      content: `For questions about these Guidelines or the App review process, Developers may contact:

Email: developer-support@iruapphub.com
Support Portal: https://iruapphub.com/developer-support`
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
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Developer Guidelines</h1>
            <p className="text-gray-600 mb-1">IRU App Hub - Version 1.0</p>
            <p className="text-sm text-gray-500">Last updated: December 7, 2025</p>
          </div>

          {/* Info Box */}
          <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-start">
            <AlertCircle className="h-5 w-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
            <p className="text-blue-800 text-sm">
              These Guidelines set out the rules and standards that all developers must follow to publish and maintain applications on IRU App Hub. By submitting an App, you agree to comply with these Guidelines and all applicable laws and regulations.
            </p>
          </div>

          {/* Table of Contents */}
          <div className="mb-12 p-6 bg-gray-50 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Table of Contents</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {sections.map((section) => (
                <a
                  key={section.number}
                  href={`#section-${section.number}`}
                  className="text-blue-600 hover:text-blue-800 transition-colors"
                >
                  {section.number}. {section.title}
                </a>
              ))}
            </div>
          </div>

          {/* Guidelines Sections */}
          <div className="space-y-12">
            {sections.map((section) => (
              <section key={section.number} id={`section-${section.number}`} className="border-l-4 border-blue-500 pl-6 scroll-mt-20">
                <div className="flex items-start mb-4">
                  <span className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-500 text-white font-bold mr-4 flex-shrink-0">
                    {section.number}
                  </span>
                  <h2 className="text-2xl font-semibold text-gray-900">{section.title}</h2>
                </div>

                {section.content && (
                  <p className="text-gray-700 whitespace-pre-line mb-6">{section.content}</p>
                )}

                {section.subsections && (
                  <div className="space-y-6">
                    {section.subsections.map((subsection, idx) => (
                      <div key={idx} className="bg-gray-50 rounded-lg p-5 border border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">{subsection.title}</h3>
                        <ul className="space-y-2">
                          {subsection.items.map((item, itemIdx) => (
                            <li key={itemIdx} className="flex items-start text-gray-700">
                              <span className="text-blue-600 font-bold mr-3">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Summary Box */}
          <div className="mt-12 p-6 bg-green-50 rounded-lg border border-green-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <FileText className="h-5 w-5 text-green-600 mr-2" />
              Key Takeaways
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-3">✓</span>
                <span><strong>Quality First:</strong> Submit well-tested, stable Apps that provide genuine value to users</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-3">✓</span>
                <span><strong>Privacy Matters:</strong> Protect user data with clear policies and secure practices</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-3">✓</span>
                <span><strong>Be Honest:</strong> Ensure your listing accurately represents your App</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-3">✓</span>
                <span><strong>Stay Secure:</strong> Keep dependencies updated and address vulnerabilities promptly</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-600 font-bold mr-3">✓</span>
                <span><strong>Support Users:</strong> Respond to issues and maintain your Apps over time</span>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="mt-8 p-6 bg-amber-50 rounded-lg border border-amber-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Need Help?</h3>
            <p className="text-gray-700 mb-4">
              If you have questions about these Guidelines or need support with the review process, please contact our developer support team:
            </p>
            <div className="space-y-2 text-gray-700">
              <p><strong>Email:</strong> developer-support@iruapphub.com</p>
              <p><strong>Support Portal:</strong> <a href="https://iruapphub.com/developer-support" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">https://iruapphub.com/developer-support</a></p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => window.print()}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Print Guidelines
            </button>
            <button
              onClick={() => navigate('/')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
