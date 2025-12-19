import { Users, FileText, AlertCircle, Lock, Gavel } from 'lucide-react';

export default function AppHubPoliciesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            App Hub Store Policies
          </h1>
          <p className="text-xl text-gray-600">
            Our comprehensive policies for developers, users, and the platform
          </p>
        </div>

        {/* Developer Policies */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-l-4 border-blue-600">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <Users className="w-8 h-8 text-blue-600" />
            Developer Policies & Agreement
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Developer Eligibility</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Must be at least 18 years old or have parental consent</li>
                <li>Must provide valid identification and contact information</li>
                <li>Must accept the Developer Agreement and Program Policies</li>
                <li>Must comply with all applicable laws and regulations</li>
                <li>Individual developers, companies, and verified vendors are welcome</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Account Responsibilities</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>You are responsible for maintaining the confidentiality of your account credentials</li>
                <li>You are responsible for all activities under your account</li>
                <li>You must notify us immediately of any unauthorized use</li>
                <li>IRU App Hub is not liable for unauthorized access to your account</li>
                <li>You must keep your profile information accurate and up-to-date</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">3. App Submission Requirements</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Apps must comply with all store content policies</li>
                <li>Provide accurate app descriptions, screenshots, and metadata</li>
                <li>Include privacy policy link for all apps collecting user data</li>
                <li>Declare correct content ratings (age-appropriate)</li>
                <li>Submit high-quality app icon (512x512px or larger)</li>
                <li>Provide at least 2 screenshots showcasing core functionality</li>
                <li>Include clear and concise app description (50-4000 characters)</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Review Process</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>All apps undergo manual and automated review before publication</li>
                <li>Average review time: 3-7 business days</li>
                <li>Apps must pass security, content, and functionality checks</li>
                <li>We may reject apps that don't meet our standards</li>
                <li>Developers receive detailed feedback on rejections</li>
                <li>Developers can appeal rejection decisions within 30 days</li>
                <li>Major updates require re-review</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Intellectual Property Rights</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>You retain all rights to your app</li>
                <li>You grant IRU App Hub a license to distribute your app on the platform</li>
                <li>You must own or have rights to all content in your app</li>
                <li>You are responsible for any copyright/trademark infringement</li>
                <li>IRU App Hub reserves the right to remove infringing content</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">6. Developer Payments & Revenue</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>IRU App Hub takes 30% commission on app sales and in-app purchases</li>
                <li>Developers receive 70% of revenue after platform fees</li>
                <li>Payments are processed monthly for apps with earnings above minimum threshold</li>
                <li>Developers must provide valid tax information for payments</li>
                <li>Payment methods include direct bank transfer and digital payment services</li>
                <li>Taxes and fees are the responsibility of the developer</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Storage Policies */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-l-4 border-indigo-600">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <FileText className="w-8 h-8 text-indigo-600" />
            Storage & Data Management Policies
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Developer Storage Limits</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Free tier developers: 5GB maximum storage for app files</li>
                <li>Premium tier developers: 100GB maximum storage</li>
                <li>Enterprise developers: Unlimited storage (custom agreements)</li>
                <li>Storage includes app binary, assets, and metadata</li>
                <li>Exceeding limits will trigger upgrade prompts</li>
                <li>Unused storage is automatically cleaned after 12 months of inactivity</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">2. App File Management</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Maximum app file size: 2GB per version</li>
                <li>Developers can store up to 10 previous versions</li>
                <li>Older versions are automatically archived after 2 years</li>
                <li>Archived versions can be retrieved upon request</li>
                <li>Deletion of versions is permanent and cannot be reversed</li>
                <li>Version history is maintained for compliance and auditing</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">3. User Data Storage</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Free users: 1GB cloud storage for personal app data</li>
                <li>Premium users: 50GB cloud storage</li>
                <li>Enterprise users: Custom storage allocations</li>
                <li>Data is encrypted at rest and in transit</li>
                <li>Unused accounts are archived after 12 months</li>
                <li>Users can request data export in standard formats</li>
                <li>Users can delete their data permanently anytime</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Backup & Recovery</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>IRU App Hub maintains daily backups of all data</li>
                <li>Backups are stored in geographically distributed data centers</li>
                <li>Developers can request data recovery up to 90 days</li>
                <li>User data recovery available for 30 days after deletion</li>
                <li>Recovery requests must be processed through support</li>
                <li>Standard recovery processing time: 5-7 business days</li>
                <li>Emergency recovery available at premium rates (24-hour processing)</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Storage Retention Policies</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Active Apps:</strong> Indefinite retention as long as account is active</li>
                <li><strong>Inactive Apps:</strong> 12-month grace period before archival</li>
                <li><strong>Removed Apps:</strong> Retained for 90 days, then deleted</li>
                <li><strong>User Account Deletion:</strong> All data deleted within 30 days</li>
                <li><strong>Legal Holds:</strong> Data retained if required by law or litigation</li>
                <li><strong>Privacy Requests:</strong> Data provided/deleted per GDPR/CCPA within 45 days</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">6. Storage Optimization</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Developers should optimize app size for faster downloads</li>
                <li>Recommended max app size: 500MB (excluding media)</li>
                <li>IRU App Hub can optimize large files automatically</li>
                <li>Compression tools available for developer use</li>
                <li>Analytics dashboard shows storage usage breakdown</li>
                <li>Recommendations provided for reducing storage footprint</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">7. Exceeding Storage Limits</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Warnings issued when reaching 80% of storage limit</li>
                <li>Account restricted at 100% capacity (no new uploads)</li>
                <li>7-day grace period to upgrade or delete files</li>
                <li>Automatic app unpublishing if storage not resolved</li>
                <li>Upgrade charges applied immediately upon selection</li>
                <li>Account suspension possible for prolonged violations</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">8. Storage Compliance</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Illegal content will be immediately deleted</li>
                <li>DMCA takedown requests honored within 24 hours</li>
                <li>Malware/malicious code removed and account suspended</li>
                <li>Storage audit conducted quarterly for compliance</li>
                <li>Developers notified of any policy violations</li>
                <li>Repeated violations may result in permanent ban</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">9. Storage Pricing</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>Free Tier:</strong> 5GB storage included</li>
                <li><strong>Premium Tier:</strong> $9.99/month (100GB storage)</li>
                <li><strong>Enterprise:</strong> Custom pricing based on needs</li>
                <li>Additional storage: $0.50 per GB per month</li>
                <li>Pro-rated billing for partial month upgrades</li>
                <li>Monthly billing cycle resets on account creation date</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">10. Storage Support</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Storage management tools available in developer dashboard</li>
                <li>Real-time storage usage analytics</li>
                <li>API for programmatic storage management</li>
                <li>Technical support for storage issues: support@iruapphub.com</li>
                <li>Response time: 24 hours for standard support</li>
                <li>Premium support available for enterprise customers</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Content Policies */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-l-4 border-red-600">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <AlertCircle className="w-8 h-8 text-red-600" />
            Content & Conduct Policies
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Prohibited Content</h3>
              <p className="text-gray-700 mb-3 font-semibold">Apps with the following content will be immediately rejected and removed:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Hate speech, discrimination, or incitement to violence</li>
                <li>Child exploitation or abuse material</li>
                <li>Graphic violence, gore, or extreme content</li>
                <li>Terrorism, extremism, or radical content</li>
                <li>Illegal products or services (drugs, weapons, etc.)</li>
                <li>Scams, fraud, or deceptive practices</li>
                <li>Malware, spyware, or harmful code</li>
                <li>Non-consensual intimate imagery</li>
                <li>Harassment, bullying, or threats</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Restricted Content</h3>
              <p className="text-gray-700 mb-3">Apps with restricted content require proper age ratings and warnings:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Adult/sexual content (must be labeled 18+)</li>
                <li>Gambling or betting (must be clearly disclosed)</li>
                <li>Alcohol or tobacco promotion (restricted to adults)</li>
                <li>Profanity or strong language (must be disclosed)</li>
                <li>Violence (must have appropriate age rating)</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Deceptive Practices</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>No misleading app titles, icons, or descriptions</li>
                <li>No fake download counts or ratings</li>
                <li>No impersonation of other apps or companies</li>
                <li>No hidden features or functions</li>
                <li>No clickbait or misleading marketing</li>
                <li>App functionality must match store description exactly</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Enforcement & Violations</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li><strong>First violation:</strong> Warning and 30-day notice to remediate</li>
                <li><strong>Second violation:</strong> Temporary suspension (30 days)</li>
                <li><strong>Third violation:</strong> Permanent removal and ban from platform</li>
                <li>Severe violations may result in immediate removal</li>
                <li>Developers can appeal enforcement actions within 14 days</li>
                <li>IRU App Hub reserves the right to modify or terminate accounts</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Security & Privacy Policies */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-l-4 border-green-600">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <Lock className="w-8 h-8 text-green-600" />
            Security & Privacy Policies
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Data Protection</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>All user data is encrypted in transit (HTTPS/TLS)</li>
                <li>Sensitive data is encrypted at rest</li>
                <li>We comply with GDPR, CCPA, and other data protection laws</li>
                <li>Users can request data deletion at any time</li>
                <li>We conduct regular security audits</li>
                <li>Developers must implement similar security measures</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Privacy Policy Requirements</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>All apps collecting user data must have a privacy policy</li>
                <li>Privacy policy must be publicly accessible</li>
                <li>Must clearly disclose data collection practices</li>
                <li>Must explain how data is used and shared</li>
                <li>Must provide user control options (opt-out, deletion)</li>
                <li>Must comply with applicable privacy laws</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">3. App Security</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Apps must not request unnecessary permissions</li>
                <li>Apps must use secure authentication methods</li>
                <li>No hardcoded API keys or credentials</li>
                <li>No unauthorized access to device resources</li>
                <li>Regular security updates required for active apps</li>
                <li>Vulnerabilities must be disclosed and patched promptly</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">4. User Account Security</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Two-factor authentication (2FA) available for all accounts</li>
                <li>Users can change passwords anytime</li>
                <li>Automatic session timeout after inactivity (30 minutes)</li>
                <li>Users can view active sessions and manage devices</li>
                <li>Suspicious activity triggers security alerts</li>
                <li>IRU App Hub will never ask for passwords via email</li>
              </ul>
            </div>
          </div>
        </div>

        {/* User Terms of Service */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-l-4 border-purple-600">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <FileText className="w-8 h-8 text-purple-600" />
            User Terms of Service
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Acceptable Use</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>You agree to use IRU App Hub only for lawful purposes</li>
                <li>You must not use the service to harm others</li>
                <li>You must not attempt to hack or bypass security</li>
                <li>You must not engage in fraudulent activities</li>
                <li>You must not spam, harass, or abuse other users</li>
                <li>Violation may result in account suspension or termination</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">2. User-Generated Content</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Users can submit reviews and ratings</li>
                <li>Reviews must be honest and based on real experience</li>
                <li>No fake, incentivized, or spam reviews</li>
                <li>IRU App Hub can remove false or abusive reviews</li>
                <li>Users retain rights to their content</li>
                <li>IRU App Hub can use reviews for marketing purposes</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Purchases & Refunds</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>All purchases are final unless stated otherwise</li>
                <li>Users can request refunds within 48 hours of purchase</li>
                <li>Refunds for defective or non-functional apps are available</li>
                <li>In-app purchases cannot be refunded after 48 hours</li>
                <li>Subscription cancellations take effect at the end of current billing cycle</li>
                <li>Billing and refund disputes are handled by customer support</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Limitation of Liability</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>IRU App Hub provides the platform "as is"</li>
                <li>We are not liable for app functionality or developer actions</li>
                <li>We are not liable for data loss or security breaches by developers</li>
                <li>Users are responsible for app selection and use</li>
                <li>Maximum liability is limited to amount paid for service</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Legal & Compliance */}
        <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-orange-600">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <Gavel className="w-8 h-8 text-orange-600" />
            Legal & Compliance
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">1. Intellectual Property</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>IRU App Hub name, logo, and design are protected</li>
                <li>Developers retain rights to their apps and content</li>
                <li>Users cannot reproduce or redistribute apps without permission</li>
                <li>Copyright infringement will result in content removal</li>
                <li>DMCA takedown requests honored within 24 hours</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">2. Legal Compliance</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>IRU App Hub complies with all applicable laws</li>
                <li>GDPR compliance for EU users</li>
                <li>CCPA compliance for California users</li>
                <li>Age verification for restricted content</li>
                <li>Regional compliance for gambling and financial apps</li>
                <li>Parental consent for users under 18 in certain jurisdictions</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">3. Policy Changes</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>IRU App Hub may update these policies at any time</li>
                <li>Users will be notified of major policy changes</li>
                <li>Continued use constitutes acceptance of new policies</li>
                <li>Developers have 30 days to comply with new policies</li>
                <li>Apps may be affected by policy updates</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">4. Support & Contact</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Support available via email: support@iruapphub.com</li>
                <li>Response time: 24-48 hours</li>
                <li>Developer support: developer@iruapphub.com</li>
                <li>Privacy inquiries: privacy@iruapphub.com</li>
                <li>Legal issues: legal@iruapphub.com</li>
                <li>Help center and FAQ available 24/7</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">5. Dispute Resolution</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Disputes governed by applicable local laws</li>
                <li>First attempt resolution through customer support</li>
                <li>Escalation to mediation if necessary</li>
                <li>Binding arbitration for legal disputes</li>
                <li>Appeal process available for enforcement actions</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 mt-16 border-l-4 border-blue-600">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Important Notes</h3>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold mt-1">•</span>
              <span>These policies are subject to change. Check back regularly for updates.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold mt-1">•</span>
              <span>IRU App Hub reserves the right to enforce these policies at its discretion.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold mt-1">•</span>
              <span>For specific policy questions or clarifications, contact our support team.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-blue-600 font-bold mt-1">•</span>
              <span>Continued use of the platform indicates acceptance of all policies.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
