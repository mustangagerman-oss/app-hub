import { CheckCircle, Shield, Users, Zap } from 'lucide-react';

export default function StandardsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            App Standards & Requirements
          </h1>
          <p className="text-xl text-gray-600">
            Learn what it takes to build and publish a quality app on IRU App Hub
          </p>
        </div>

        {/* Section 1: Requirements for Apps */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-blue-600" />
            Requirements & Standards for Apps
          </h2>

          {/* A. Technical & Quality Requirements */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-l-4 border-blue-600">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">A. Technical & Quality Requirements</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">1. Stability & Performance</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>App must not crash or freeze frequently</li>
                  <li>Reasonable loading times</li>
                  <li>Works on the supported OS versions and device types (screen sizes, resolutions, etc.)</li>
                  <li>No unfinished or placeholder screens in production</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">2. Platform Compliance</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Uses approved APIs/SDKs only</li>
                  <li>No hidden or undocumented system calls</li>
                  <li>No breaking of OS-level restrictions (e.g., background behavior, notifications, battery use)</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">3. Security</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>No malware, spyware, or hidden code</li>
                  <li>Secure communication using HTTPS/TLS</li>
                  <li>Proper handling of authentication (no plain-text passwords, no hardcoded API keys)</li>
                  <li>No unauthorized code injection, keylogging, or device rooting/jailbreaking attempts</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">4. Data Integrity</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>App should correctly save, sync, and restore user data</li>
                  <li>No corrupting local storage, database, or files</li>
                </ul>
              </div>
            </div>
          </div>

          {/* B. Privacy & Data Protection */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-l-4 border-green-600">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">B. Privacy & Data Protection</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">1. Clear Privacy Policy</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>A publicly accessible privacy policy link</li>
                  <li>Explains what data is collected, why, how it's used, who it's shared with</li>
                  <li>Complies with relevant laws (GDPR, etc. depending on your region/market)</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">2. Data Minimization</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Collect only what is necessary for the app's core functions</li>
                  <li>Avoid excessive permissions (e.g., don't ask for camera if you don't need it)</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">3. User Consent & Control</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Ask permission before accessing sensitive data (contacts, location, mic, camera)</li>
                  <li>Allow users to delete their data or account</li>
                  <li>For analytics/ads, disclose and allow opt-out where legally required</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">4. Secure Storage</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Sensitive data encrypted at rest</li>
                  <li>Token-based auth, no storing passwords in plain text</li>
                  <li>Use secure OS vault/keystore when possible</li>
                </ul>
              </div>
            </div>
          </div>

          {/* C. Content & Conduct Requirements */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-l-4 border-purple-600">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">C. Content & Conduct Requirements</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">1. Prohibited Content</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>No hate speech, incitement to violence, terrorist content</li>
                  <li>No child exploitation, extreme graphic violence</li>
                  <li>No illegal products/services promotion (drugs, weapons, etc., subject to local law)</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">2. Age-Appropriate Content</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Apps must declare correct age rating</li>
                  <li>Parental gates or restrictions for content not suitable for minors</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">3. Intellectual Property</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>No unauthorized use of copyrighted content, logos, trademarks, or brand names</li>
                  <li>No "clones" copying another app's brand identity</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">4. User-Generated Content (UGC)</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Must have moderation tools (report, block, remove)</li>
                  <li>Clear community guidelines</li>
                  <li>Mechanism to act on abuse reports promptly</li>
                </ul>
              </div>
            </div>
          </div>

          {/* D. UX, Design, & Transparency */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-l-4 border-orange-600">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">D. UX, Design, & Transparency</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">1. Honest Description</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Store listing must match the actual app behavior</li>
                  <li>No misleading titles, icons, screenshots, or promises</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">2. No Deceptive Behavior</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>No fake system alerts, fake "virus warnings," or scare tactics</li>
                  <li>No hidden ads or functions that appear only after install</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">3. Advertising Standards</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Ads must be clearly labeled</li>
                  <li>No full-screen ads that trap users (no close button, forced waiting beyond reasonable)</li>
                  <li>No ads that mimic system UI</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">4. Accessibility</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Basic support for screen readers where possible</li>
                  <li>Legible fonts, sufficient contrast</li>
                  <li>Avoid flashing content that could harm users (e.g., photosensitive epilepsy)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* E. Monetization & Payments */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-red-600">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">E. Monetization & Payments</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">1. Transparent Pricing</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Declare if the app is free, freemium, or paid</li>
                  <li>Clearly describe in-app purchases (IAPs), subscriptions, and their price</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">2. Fair Subscription Practices</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>No dark patterns to trap users in subscriptions</li>
                  <li>Easy to understand cancellation process</li>
                  <li>Reminders for trials converting to paid (if store requires it)</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">3. Refunds & Disputes</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Clear policy for refunds (often handled by platform, but your App Hub can have its own rules)</li>
                  <li>Contact information for billing-related issues</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Requirements for App Hub */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 flex items-center gap-3">
            <Shield className="w-8 h-8 text-purple-600" />
            Requirements & Standards for the App Hub
          </h2>

          {/* A. Core Functional Requirements */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-l-4 border-blue-600">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">A. Core Functional Requirements</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">1. App Listing Structure</h4>
                <p className="text-gray-700 mb-3">Each app should have:</p>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Name, logo/icon, category</li>
                  <li>Short & long description</li>
                  <li>Screenshots / promo video</li>
                  <li>Developer name + verified profile</li>
                  <li>Version, release date, changelog</li>
                  <li>Supported platforms/devices</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">2. Search & Discovery</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Search bar with filters (category, price, rating, platform, popularity)</li>
                  <li>Recommendations: featured apps, trending, new, editor's picks</li>
                  <li>Tags (productivity, health, finance, etc.)</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">3. Ratings & Reviews</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>1–5 star system</li>
                  <li>User reviews with timestamps</li>
                  <li>Ability to flag abusive or fake reviews</li>
                  <li>Policy against incentivized/fake reviews</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">4. Download & Installation Flow</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Clear "Install / Get App" or "Visit Website" button</li>
                  <li>For mobile/desktop: link to platform store or direct download</li>
                  <li>For web apps: open app in browser or launch URL securely</li>
                </ul>
              </div>
            </div>
          </div>

          {/* B. Governance & Policy Framework */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-l-4 border-green-600">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">B. Governance & Policy Framework</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">1. Developer Policies</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Eligibility (who can publish—individuals, companies, verified vendors)</li>
                  <li>Required documents (business registration, contact info, tax ID if needed)</li>
                  <li>App review process, rejection reasons, and appeal routes</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">2. Content Policies</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>What is strictly prohibited (e.g., illegal content)</li>
                  <li>What is restricted (e.g., gambling, adult content) and how it's controlled</li>
                  <li>How policy violations are handled (warning, suspension, removal)</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">3. Security & Review</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Manual / automated malware scanning</li>
                  <li>Review checklist: permissions, privacy policy presence, content compliance</li>
                  <li>Periodic re-review for major updates</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">4. Legal</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Terms of Service for developers</li>
                  <li>Terms of Service for users</li>
                  <li>Privacy Policy for the App Hub platform itself</li>
                  <li>Data processing agreements if third-party integrations are used</li>
                </ul>
              </div>
            </div>
          </div>

          {/* C. User & Developer Experience */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-l-4 border-purple-600">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">C. User & Developer Experience</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">1. Developer Dashboard</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Submit new apps / versions</li>
                  <li>View download stats, ratings, revenue (if monetized)</li>
                  <li>Manage app metadata (description, screenshots, categories)</li>
                  <li>Access policy notices and violation reports</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">2. User Account Area</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Saved/installed apps list</li>
                  <li>Purchase history / subscription overview (if relevant)</li>
                  <li>Settings for notifications, language, region</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">3. Support & Communication</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Help center / FAQ for users and developers</li>
                  <li>Ticket system or email for support</li>
                  <li>Status page for outages or incidents (optional but professional)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* D. Security, Compliance & Reliability */}
          <div className="bg-white rounded-xl shadow-lg p-8 mb-8 border-l-4 border-orange-600">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">D. Security, Compliance & Reliability for the Store</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">1. Platform Security</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Secure authentication (2FA option)</li>
                  <li>Protection against injection, XSS, CSRF, etc.</li>
                  <li>Secure handling of developer binaries and store assets</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">2. Compliance</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Data protection (GDPR/other applicable laws)</li>
                  <li>Records of consent for cookies/analytics (if used)</li>
                  <li>Compliance for in-store payments (PCI-DSS via payment provider, etc.)</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">3. Audit & Logging</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Log app submissions, approvals, rejections</li>
                  <li>Log admin/developer actions for traceability</li>
                  <li>Mechanisms to investigate abuse or fraud</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">4. Availability</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Uptime targets (e.g., 99%+)</li>
                  <li>Regular backups of metadata and critical records</li>
                  <li>Rollback capability if a harmful app or update slips through</li>
                </ul>
              </div>
            </div>
          </div>

          {/* E. Visual & UX Standards */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-red-600">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">E. Visual & UX Standards</h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">1. Clean, Consistent Design</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Standard layout for all app pages</li>
                  <li>Consistent buttons, typography, spacing</li>
                  <li>Responsive design (desktop, tablet, mobile)</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">2. Branding</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Clear identity for the App Hub (logo, color system)</li>
                  <li>Standardized app icons sizes and formats</li>
                  <li>Guidelines for promotional banners / featured sections</li>
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">3. Localization & Regions</h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Support multiple languages where relevant</li>
                  <li>Regional content / compliance (e.g., different rules for specific countries)</li>
                  <li>Local currency display if apps are sold</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
            <CheckCircle className="w-8 h-8 mb-3" />
            <h4 className="text-lg font-semibold mb-2">Quality First</h4>
            <p className="text-sm">All apps meet strict quality and performance standards</p>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
            <Shield className="w-8 h-8 mb-3" />
            <h4 className="text-lg font-semibold mb-2">Secure & Safe</h4>
            <p className="text-sm">Your privacy and security are our top priorities</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
            <Users className="w-8 h-8 mb-3" />
            <h4 className="text-lg font-semibold mb-2">Developer Support</h4>
            <p className="text-sm">Clear guidelines and support for app developers</p>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white shadow-lg">
            <Zap className="w-8 h-8 mb-3" />
            <h4 className="text-lg font-semibold mb-2">Transparent</h4>
            <p className="text-sm">Open communication and fair policies for all</p>
          </div>
        </div>
      </div>
    </div>
  );
}
