import { ArrowLeft, CheckSquare, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

interface ChecklistItem {
  id: string;
  code: string;
  title: string;
  description: string;
  checked?: boolean;
  notes?: string;
}

interface ChecklistSection {
  id: string;
  number: string;
  title: string;
  items: ChecklistItem[];
}

export default function AppApprovalChecklistPage() {
  const navigate = useNavigate();
  const [sections, setSections] = useState<ChecklistSection[]>([
    {
      id: 'section1',
      number: '1',
      title: 'App & Developer Information',
      items: [
        {
          id: 'item1_1',
          code: '1.1',
          title: 'App name & branding',
          description: 'Check name, icon, and branding are consistent, not misleading, and don\'t infringe trademarks.'
        },
        {
          id: 'item1_2',
          code: '1.2',
          title: 'Category & tags',
          description: 'Check correct category and relevant tags for IRU App Hub filters.'
        },
        {
          id: 'item1_3',
          code: '1.3',
          title: 'App description',
          description: 'Descriptions clearly explain what the app does; no false promises.'
        },
        {
          id: 'item1_4',
          code: '1.4',
          title: 'Screenshots / media',
          description: 'Screenshots/videos match real UI and features.'
        },
        {
          id: 'item1_5',
          code: '1.5',
          title: 'Developer identity',
          description: 'Developer profile is complete and credible.'
        },
        {
          id: 'item1_6',
          code: '1.6',
          title: 'Version & changelog',
          description: 'Version number and changelog are provided and accurate.'
        }
      ]
    },
    {
      id: 'section2',
      number: '2',
      title: 'Technical & Quality',
      items: [
        {
          id: 'item2_1',
          code: '2.1',
          title: 'Basic stability',
          description: 'Installs, opens, and closes without crashes.'
        },
        {
          id: 'item2_2',
          code: '2.2',
          title: 'Performance',
          description: 'Loads in reasonable time and runs smoothly.'
        },
        {
          id: 'item2_3',
          code: '2.3',
          title: 'Supported platforms',
          description: 'Declared OS/devices match reality.'
        },
        {
          id: 'item2_4',
          code: '2.4',
          title: 'No placeholder content',
          description: 'No test/placeholder/unfinished content in production.'
        },
        {
          id: 'item2_5',
          code: '2.5',
          title: 'Offline behavior',
          description: 'Reasonable behavior and messages when offline.'
        },
        {
          id: 'item2_6',
          code: '2.6',
          title: 'Resource usage',
          description: 'No extreme battery/data/CPU consumption.'
        }
      ]
    },
    {
      id: 'section3',
      number: '3',
      title: 'Security',
      items: [
        {
          id: 'item3_1',
          code: '3.1',
          title: 'No malicious behavior',
          description: 'No keylogging, hidden installs, or suspicious activity.'
        },
        {
          id: 'item3_2',
          code: '3.2',
          title: 'Secure network traffic',
          description: 'Sensitive traffic uses HTTPS/TLS.'
        },
        {
          id: 'item3_3',
          code: '3.3',
          title: 'Secret management',
          description: 'No hardcoded passwords or API keys.'
        },
        {
          id: 'item3_4',
          code: '3.4',
          title: 'Authentication flow',
          description: 'Login/logout/session handling is correct.'
        },
        {
          id: 'item3_5',
          code: '3.5',
          title: 'Third-party SDKs',
          description: 'SDKs are reputable and necessary.'
        }
      ]
    },
    {
      id: 'section4',
      number: '4',
      title: 'Privacy & Data Protection',
      items: [
        {
          id: 'item4_1',
          code: '4.1',
          title: 'Privacy policy',
          description: 'Valid, accessible privacy policy link.'
        },
        {
          id: 'item4_2',
          code: '4.2',
          title: 'Data collection clarity',
          description: 'Policy explains data, purpose, storage, sharing.'
        },
        {
          id: 'item4_3',
          code: '4.3',
          title: 'Minimal permissions',
          description: 'Only necessary permissions requested.'
        },
        {
          id: 'item4_4',
          code: '4.4',
          title: 'Permission prompts',
          description: 'Clear explanation for sensitive permission requests.'
        },
        {
          id: 'item4_5',
          code: '4.5',
          title: 'User data control',
          description: 'Users can access/correct/delete data where relevant.'
        },
        {
          id: 'item4_6',
          code: '4.6',
          title: 'Children\'s data',
          description: 'If for children, complies with child data rules.'
        }
      ]
    },
    {
      id: 'section5',
      number: '5',
      title: 'Content & Conduct',
      items: [
        {
          id: 'item5_1',
          code: '5.1',
          title: 'No illegal content',
          description: 'No promotion of illegal activities/products.'
        },
        {
          id: 'item5_2',
          code: '5.2',
          title: 'No hate / abuse',
          description: 'No hate speech or harassment.'
        },
        {
          id: 'item5_3',
          code: '5.3',
          title: 'No sexual exploitation',
          description: 'No child exploitation or illegal adult content.'
        },
        {
          id: 'item5_4',
          code: '5.4',
          title: 'Age rating',
          description: 'Declared age rating matches content.'
        },
        {
          id: 'item5_5',
          code: '5.5',
          title: 'IP & copyright',
          description: 'No obvious copyright/trademark infringement.'
        },
        {
          id: 'item5_6',
          code: '5.6',
          title: 'UGC moderation',
          description: 'Tools to report/block/remove harmful user content.'
        },
        {
          id: 'item5_7',
          code: '5.7',
          title: 'Community rules',
          description: 'Clear rules if there is community interaction.'
        }
      ]
    },
    {
      id: 'section6',
      number: '6',
      title: 'UX, Transparency & Ads',
      items: [
        {
          id: 'item6_1',
          code: '6.1',
          title: 'Honest behavior',
          description: 'Features match IRU App Hub listing.'
        },
        {
          id: 'item6_2',
          code: '6.2',
          title: 'Usability',
          description: 'Core flows are understandable.'
        },
        {
          id: 'item6_3',
          code: '6.3',
          title: 'Ads clearly labeled',
          description: 'Ads are visually distinct.'
        },
        {
          id: 'item6_4',
          code: '6.4',
          title: 'Non-intrusive ads',
          description: 'Full-screen ads have clear close; no traps.'
        },
        {
          id: 'item6_5',
          code: '6.5',
          title: 'No fake system UI',
          description: 'Does not mimic OS/system alerts to trick users.'
        },
        {
          id: 'item6_6',
          code: '6.6',
          title: 'Basic accessibility',
          description: 'Readable text; no extreme flashing.'
        }
      ]
    },
    {
      id: 'section7',
      number: '7',
      title: 'Monetization & Payments',
      items: [
        {
          id: 'item7_1',
          code: '7.1',
          title: 'Pricing clarity',
          description: 'Clearly free/paid/freemium/subscription.'
        },
        {
          id: 'item7_2',
          code: '7.2',
          title: 'IAPs & subscriptions',
          description: 'In-app purchases/subscriptions are explained.'
        },
        {
          id: 'item7_3',
          code: '7.3',
          title: 'No dark patterns',
          description: 'No manipulative purchase flows.'
        },
        {
          id: 'item7_4',
          code: '7.4',
          title: 'Subscription terms',
          description: 'Billing/renewal/cancellation clearly explained.'
        },
        {
          id: 'item7_5',
          code: '7.5',
          title: 'Refund info',
          description: 'Refund rules referenced where applicable.'
        }
      ]
    },
    {
      id: 'section8',
      number: '8',
      title: 'Store Integration & Compliance',
      items: [
        {
          id: 'item8_1',
          code: '8.1',
          title: 'IRU metadata complete',
          description: 'All IRU App Hub fields filled.'
        },
        {
          id: 'item8_2',
          code: '8.2',
          title: 'External links',
          description: 'Website/support/privacy/terms links work.'
        },
        {
          id: 'item8_3',
          code: '8.3',
          title: 'Support contact',
          description: 'Developer support contact is valid.'
        },
        {
          id: 'item8_4',
          code: '8.4',
          title: 'IRU policies compliance',
          description: 'Complies with IRU App Hub policies.'
        },
        {
          id: 'item8_5',
          code: '8.5',
          title: 'Regional/legal',
          description: 'Allowed in target regions (legal/compliance).'
        }
      ]
    }
  ]);

  const [reviewerName, setReviewerName] = useState('');
  const [dateReviewed, setDateReviewed] = useState('');
  const [riskLevel, setRiskLevel] = useState('');
  const [decision, setDecision] = useState('');
  const [conditions, setConditions] = useState('');

  const toggleItem = (sectionId: string, itemId: string) => {
    setSections(sections.map(section => {
      if (section.id === sectionId) {
        return {
          ...section,
          items: section.items.map(item => {
            if (item.id === itemId) {
              return { ...item, checked: !item.checked };
            }
            return item;
          })
        };
      }
      return section;
    }));
  };

  const updateItemNotes = (sectionId: string, itemId: string, notes: string) => {
    setSections(sections.map(section => {
      if (section.id === sectionId) {
        return {
          ...section,
          items: section.items.map(item => {
            if (item.id === itemId) {
              return { ...item, notes };
            }
            return item;
          })
        };
      }
      return section;
    }));
  };

  const checkedCount = sections.reduce((sum, section) => 
    sum + section.items.filter(item => item.checked).length, 0
  );
  const totalCount = sections.reduce((sum, section) => sum + section.items.length, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Apps
        </button>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">App Approval Checklist</h1>
            <p className="text-gray-600">
              IRU App Hub - Internal Review & Approval Tool
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-blue-900">Overall Progress</span>
              <span className="text-sm font-semibold text-blue-900">{checkedCount} of {totalCount} items completed</span>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(checkedCount / totalCount) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Checklist Sections */}
          <div className="space-y-12 mb-12">
            {sections.map((section) => (
              <section key={section.id} className="border-l-4 border-blue-500 pl-6">
                <div>
                  <div className="flex items-center mb-6">
                    <span className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-500 text-white font-bold mr-4">
                      {section.number}
                    </span>
                    <h2 className="text-2xl font-semibold text-gray-900">{section.title}</h2>
                  </div>

                  <div className="space-y-6">
                    {section.items.map((item) => (
                      <div key={item.id} className="border rounded-lg p-4 bg-gray-50 hover:bg-gray-100 transition-colors">
                        <div className="flex items-start mb-3">
                          <button
                            onClick={() => toggleItem(section.id, item.id)}
                            className={`mr-4 mt-1 flex-shrink-0 p-1 rounded transition-colors ${
                              item.checked
                                ? 'bg-green-500 text-white'
                                : 'bg-gray-300 text-gray-600 hover:bg-gray-400'
                            }`}
                          >
                            <CheckSquare className="h-5 w-5" />
                          </button>
                          <div className="flex-grow">
                            <div className="flex items-center mb-1">
                              <span className="text-sm font-semibold text-blue-600 mr-2">{item.code}</span>
                              <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                            </div>
                            <p className="text-gray-600 text-sm">{item.description}</p>
                          </div>
                        </div>
                        <div className="ml-12">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Notes:</label>
                          <textarea
                            value={item.notes || ''}
                            onChange={(e) => updateItemNotes(section.id, item.id, e.target.value)}
                            placeholder="Add any notes or observations..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                            rows={2}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            ))}
          </div>

          {/* Final Decision Section */}
          <div className="border-t-2 border-gray-300 pt-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Final Decision (For Internal Use)</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reviewer Name:</label>
                <input
                  type="text"
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="Enter reviewer name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date Reviewed:</label>
                <input
                  type="date"
                  value={dateReviewed}
                  onChange={(e) => setDateReviewed(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Overall Risk Level:</label>
                <select
                  value={riskLevel}
                  onChange={(e) => setRiskLevel(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select risk level...</option>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Decision:</label>
                <select
                  value={decision}
                  onChange={(e) => setDecision(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select decision...</option>
                  <option value="Approved">Approved</option>
                  <option value="Approved with conditions">Approved with conditions</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Conditions / Issues to Fix:</label>
              <textarea
                value={conditions}
                onChange={(e) => setConditions(e.target.value)}
                placeholder="List any conditions or issues that need to be addressed..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows={4}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex gap-4">
            <button
              onClick={() => window.print()}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Print Checklist
            </button>
            <button
              onClick={() => navigate('/')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
            >
              Back to Apps
            </button>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start">
          <AlertCircle className="h-5 w-5 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
          <p className="text-amber-800 text-sm">
            This checklist is designed for IRU App Hub review team members. Each item should be carefully evaluated before making an approval decision. Print or save the completed checklist for your records.
          </p>
        </div>
      </div>
    </div>
  );
}
