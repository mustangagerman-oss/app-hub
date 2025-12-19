import { ArrowLeft, Check, Star, HardDrive, AlertCircle, TrendingUp, Loader } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config/constants';

interface Plan {
  id: string;
  name: string;
  price: number | string;
  billingCycle: string;
  description: string;
  features: string[];
  isActive: boolean;
  period?: string;
  revenueShare?: string;
  storage?: string;
  storageOverage?: string;
  hardLimit?: string;
  storageNote?: string;
  popular?: boolean;
  buttonText?: string;
  buttonVariant?: string;
  audience?: string;
  autoScale?: boolean;
}

const defaultPlans: Plan[] = [
    {
      id: '1',
      name: 'Free',
      price: 0,
      billingCycle: 'forever',
      description: 'Perfect for MVPs and prototyping',
      features: ['1 published app', 'Basic analytics', 'Community support', 'Automatic updates', 'Access to IRU Developer Forum'],
      isActive: true,
    },
    {
      id: '2',
      name: 'Pro',
      price: 25000,
      billingCycle: 'month',
      description: 'Production-ready hosting and support',
      features: ['Unlimited published apps', 'Advanced analytics', 'Priority email support', '99.5% uptime SLA', 'Daily automated backups', 'SSL certificates included', 'CDN distribution', 'API rate: 10,000 req/day'],
      isActive: true,
    },
    {
      id: '3',
      name: 'Partner',
      price: 0,
      billingCycle: 'custom',
      description: 'Enterprise-grade with custom SLAs',
      features: ['Unlimited apps and updates', 'Advanced analytics & reporting', '24/7 dedicated support', '99.95% uptime SLA', 'Hourly backups + disaster recovery', 'Priority API access', 'Custom compliance options', 'White-label solutions available'],
      isActive: true,
    },
  ];

export default function PricingPage() {
  const navigate = useNavigate();
  const [isYearly, setIsYearly] = useState(false);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        setLoading(true);
        const url = `${API_BASE_URL}/public/plans`;
        console.log('Fetching plans from:', url);
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: Failed to fetch plans`);
        }
        const data = await response.json();
        if (data?.data && Array.isArray(data.data) && data.data.length > 0) {
          // Map database plans to UI format
          const formattedPlans = data.data.map((plan: Plan) => ({
            ...plan,
            period: plan.billingCycle === 'month' ? 'per month' : plan.billingCycle === 'year' ? 'per year' : plan.billingCycle,
            description: plan.description || 'Developer plan',
            revenueShare: plan.name === 'Free' ? '15%' : plan.name === 'Pro' ? '10%' : '5–8% or annual contract',
            storage: plan.name === 'Free' ? '1 GB' : plan.name === 'Pro' ? '20 GB' : '100–500 GB',
            storageOverage: plan.name === 'Free' ? '1,000 RWF per GB/month' : plan.name === 'Pro' ? '500 RWF per GB/month' : 'Custom pricing',
            hardLimit: plan.name === 'Free' ? '3 GB' : undefined,
            storageNote: plan.name === 'Free' 
              ? 'Includes app assets and user data. Ideal for testing and MVP development.'
              : plan.name === 'Pro'
              ? 'Covers production hosting, regular backups, and reliable uptime. Storage auto-scales with monthly billing.'
              : 'Storage negotiated per contract. Includes SLA-backed backups, compliance options, and premium support.',
            popular: plan.name === 'Pro',
            buttonText: plan.name === 'Free' ? 'Get Started Free' : plan.name === 'Pro' ? 'Start Free Trial' : 'Contact Sales',
            buttonVariant: plan.name === 'Free' ? 'outline' : plan.name === 'Pro' ? 'primary' : 'secondary',
            audience: 'For Developers',
            autoScale: plan.name === 'Pro',
            price: plan.price.toString(),
          }));
          setPlans(formattedPlans);
          setError(null);
        } else {
          // Fall back to default plans if API returns empty
          console.warn('API returned empty plans, using defaults');
          const formattedPlans = defaultPlans.map((plan: Plan) => ({
            ...plan,
            period: plan.billingCycle === 'month' ? 'per month' : plan.billingCycle === 'year' ? 'per year' : plan.billingCycle,
            description: plan.description || 'Developer plan',
            revenueShare: plan.name === 'Free' ? '15%' : plan.name === 'Pro' ? '10%' : '5–8% or annual contract',
            storage: plan.name === 'Free' ? '1 GB' : plan.name === 'Pro' ? '20 GB' : '100–500 GB',
            storageOverage: plan.name === 'Free' ? '1,000 RWF per GB/month' : plan.name === 'Pro' ? '500 RWF per GB/month' : 'Custom pricing',
            hardLimit: plan.name === 'Free' ? '3 GB' : undefined,
            storageNote: plan.name === 'Free' 
              ? 'Includes app assets and user data. Ideal for testing and MVP development.'
              : plan.name === 'Pro'
              ? 'Covers production hosting, regular backups, and reliable uptime. Storage auto-scales with monthly billing.'
              : 'Storage negotiated per contract. Includes SLA-backed backups, compliance options, and premium support.',
            popular: plan.name === 'Pro',
            buttonText: plan.name === 'Free' ? 'Get Started Free' : plan.name === 'Pro' ? 'Start Free Trial' : 'Contact Sales',
            buttonVariant: plan.name === 'Free' ? 'outline' : plan.name === 'Pro' ? 'primary' : 'secondary',
            audience: 'For Developers',
            autoScale: plan.name === 'Pro',
            price: plan.price.toString(),
          }));
          setPlans(formattedPlans);
          setError(null);
        }
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Unknown error';
        console.error('Failed to fetch pricing plans:', errorMsg);
        console.log('Falling back to default plans');
        
        // Use default plans as fallback
        const formattedPlans = defaultPlans.map((plan: Plan) => ({
          ...plan,
          period: plan.billingCycle === 'month' ? 'per month' : plan.billingCycle === 'year' ? 'per year' : plan.billingCycle,
          description: plan.description || 'Developer plan',
          revenueShare: plan.name === 'Free' ? '15%' : plan.name === 'Pro' ? '10%' : '5–8% or annual contract',
          storage: plan.name === 'Free' ? '1 GB' : plan.name === 'Pro' ? '20 GB' : '100–500 GB',
          storageOverage: plan.name === 'Free' ? '1,000 RWF per GB/month' : plan.name === 'Pro' ? '500 RWF per GB/month' : 'Custom pricing',
          hardLimit: plan.name === 'Free' ? '3 GB' : undefined,
          storageNote: plan.name === 'Free' 
            ? 'Includes app assets and user data. Ideal for testing and MVP development.'
            : plan.name === 'Pro'
            ? 'Covers production hosting, regular backups, and reliable uptime. Storage auto-scales with monthly billing.'
            : 'Storage negotiated per contract. Includes SLA-backed backups, compliance options, and premium support.',
          popular: plan.name === 'Pro',
          buttonText: plan.name === 'Free' ? 'Get Started Free' : plan.name === 'Pro' ? 'Start Free Trial' : 'Contact Sales',
          buttonVariant: plan.name === 'Free' ? 'outline' : plan.name === 'Pro' ? 'primary' : 'secondary',
          audience: 'For Developers',
          autoScale: plan.name === 'Pro',
          price: plan.price.toString(),
        }));
        setPlans(formattedPlans);
        setError(null); // Don't show error since we have a fallback
      } finally {
        setLoading(false);
      }
    };

    fetchPlans();
  }, []);

  const faqs = [
    {
      question: "What's included in storage?",
      answer: "Storage includes your app binary, assets, user data backups, and metadata. It does NOT count API calls or bandwidth."
    },
    {
      question: "What happens if I exceed my storage limit?",
      answer: "On Free plan: exceeding 3GB requires upgrade. On Pro plan: automatic overage billing at 500 RWF/GB. We notify you at 80% capacity."
    },
    {
      question: "Can I upgrade or downgrade anytime?",
      answer: "Yes! Changes take effect immediately. If downgrading, ensure your app size fits the new plan's limit."
    },
    {
      question: "What's the revenue share breakdown?",
      answer: "Revenue share is calculated on net sales after platform fees. You receive your cut monthly. Free plan: 15%, Pro: 10%, Partner: 5-8%."
    },
    {
      question: "Do you offer annual discounts?",
      answer: "Yes! Pro plan users get 20% discount when paying annually (300,000 RWF/year instead of 25,000/month × 12)."
    },
    {
      question: "What support is included?",
      answer: "Free: community forum. Pro: email support (24-48hrs). Partner: 24/7 phone & email with dedicated manager."
    },
    {
      question: "Is there a trial for Pro plan?",
      answer: "Yes! 30-day free trial. No credit card required. Full access to all Pro features."
    },
    {
      question: "Can I get custom storage limits?",
      answer: "Absolutely! Contact our Partner sales team. Custom contracts available for storage 500GB+"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => navigate('/')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Back to Apps
        </button>

        <div className="text-center mb-12 px-2 sm:mb-16">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Developer Pricing Plans</h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Transparent, developer-friendly pricing. No hidden fees. All plans include storage, hosting, and automatic backups.
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <Loader className="h-8 w-8 text-blue-600 animate-spin" />
            <span className="ml-3 text-gray-600">Loading pricing plans...</span>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8 text-red-700">
            {error}
          </div>
        )}

        {/* Content */}
        {!loading && plans.length > 0 && (
          <>
        {/* Monthly/Yearly Toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-center mt-8 sm:mt-10 gap-3 sm:gap-4 mb-10 sm:mb-12">
          <span className={`text-sm sm:text-base font-semibold ${!isYearly ? 'text-gray-900' : 'text-gray-500'}`}>Monthly</span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className={`relative w-14 h-7 sm:w-16 sm:h-8 rounded-full transition-colors ${isYearly ? 'bg-blue-600' : 'bg-gray-300'}`}
          >
            <div
              className={`absolute top-1 left-1 w-5 h-5 sm:w-6 sm:h-6 bg-white rounded-full transition-transform ${isYearly ? 'translate-x-7 sm:translate-x-8' : ''}`}
            />
          </button>
          <span className={`text-sm sm:text-base font-semibold ${isYearly ? 'text-gray-900' : 'text-gray-500'}`}>Yearly</span>
          {isYearly && (
            <span className="ml-0 sm:ml-2 bg-green-100 text-green-800 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
              Save 20%
            </span>
          )}
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16 px-2 sm:px-0">
          {[...plans].sort((a, b) => {
            const order: { [key: string]: number } = { 'Free': 0, 'Pro': 1, 'Partner': 2 };
            const aOrder = order[a.name] !== undefined ? order[a.name] : 999;
            const bOrder = order[b.name] !== undefined ? order[b.name] : 999;
            return aOrder - bOrder;
          }).map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-lg shadow-lg overflow-hidden ${
                plan.popular ? 'ring-2 ring-blue-500 md:transform md:scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 z-10 w-full pt-2 sm:pt-3">
                  <div className="flex justify-center">
                    <span className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold flex items-center gap-1 shadow-lg">
                      <Star className="h-4 w-4 sm:h-5 sm:w-5 fill-current" />
                      Most Popular
                    </span>
                  </div>
                </div>
              )}

              <div className="p-4 sm:p-6 md:p-8 pt-8 sm:pt-10 md:pt-12">
                {/* Plan Header */}
                <div className="text-center mb-4 sm:mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center mb-2 flex-wrap">
                    <span className="text-gray-600 mr-1 text-sm sm:text-base">RWF</span>
                    <span className="text-3xl sm:text-4xl font-bold text-gray-900">
                      {plan.name === 'Free' 
                        ? '0' 
                        : plan.name === 'Partner'
                        ? 'Custom'
                        : isYearly 
                          ? (plan.price === '25000' ? '300,000' : '259,800')
                          : plan.price}
                    </span>
                    <span className="text-gray-600 ml-1">
                      {plan.name !== 'Partner' && (isYearly ? '/year' : '/month')}
                    </span>
                  </div>
                  <p className="text-gray-600 text-xs sm:text-sm">{plan.description}</p>
                </div>

                {/* Revenue Share & Storage Summary */}
                <div className="bg-gray-50 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6 space-y-1 sm:space-y-2">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-gray-700 font-semibold">Revenue Share:</span>
                    <span className="text-gray-900 font-bold">{plan.revenueShare}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-gray-700 font-semibold">Included Storage:</span>
                    <span className="text-gray-900 font-bold flex items-center gap-1">
                      <HardDrive className="h-3 w-3 sm:h-4 sm:w-4" />
                      {plan.storage}
                    </span>
                  </div>
                  {plan.name !== 'Partner' && (
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-gray-700 font-semibold">Overage Cost:</span>
                      <span className="text-orange-600 font-semibold">{plan.storageOverage}</span>
                    </div>
                  )}
                </div>

                {/* Storage & Hosting Info */}
                <div className="bg-blue-50 border-l-4 border-blue-500 p-3 sm:p-4 mb-4 sm:mb-6 rounded">
                  <div className="flex gap-2 mb-2">
                    <HardDrive className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-gray-900 text-xs sm:text-sm">Storage & Hosting</p>
                      <p className="text-gray-700 text-xs sm:text-sm">{plan.storageNote}</p>
                      {plan.hardLimit && (
                        <p className="text-red-600 font-semibold text-xs mt-2 flex items-center gap-1">
                          <AlertCircle className="h-2 w-2 sm:h-3 sm:w-3" />
                          Hard limit: {plan.hardLimit}. Upgrade required if exceeded.
                        </p>
                      )}
                      {plan.autoScale && (
                        <p className="text-green-600 font-semibold text-xs mt-2 flex items-center gap-1">
                          <TrendingUp className="h-2 w-2 sm:h-3 sm:w-3" />
                          Auto-scales with monthly billing
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-2 sm:space-y-3 mb-6 sm:mb-8">
                  {plan.features && plan.features.map((feature: string, featureIndex: number) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mr-2 sm:mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-xs sm:text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => navigate(`/payment?plan=${plan.name.toLowerCase()}`)}
                  className={`w-full py-2 sm:py-3 px-4 sm:px-6 rounded-lg font-semibold text-sm sm:text-base transition-all ${
                    plan.buttonVariant === 'primary'
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg'
                      : plan.buttonVariant === 'secondary'
                      ? 'bg-gray-800 text-white hover:bg-gray-900'
                      : 'border-2 border-gray-300 text-gray-700 hover:border-gray-400'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
          </>
        )}

        {/* Storage Comparison Table */}
        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-8 mb-12 sm:mb-16 mx-2 sm:mx-0">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Storage & Hosting Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-gray-300 bg-gray-50">
                  <th className="text-left py-2 sm:py-4 px-2 sm:px-4 font-semibold text-gray-900">Feature</th>
                  <th className="text-center py-2 sm:py-4 px-2 sm:px-4 font-semibold text-gray-900 text-xs sm:text-base">Free</th>
                  <th className="text-center py-2 sm:py-4 px-2 sm:px-4 font-semibold text-gray-900 text-xs sm:text-base">Pro</th>
                  <th className="text-center py-2 sm:py-4 px-2 sm:px-4 font-semibold text-gray-900 text-xs sm:text-base">Partner</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 font-semibold text-gray-900">Included Storage</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-gray-700">1 GB</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-gray-700">20 GB</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-gray-700">100–500 GB</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="py-2 sm:py-4 px-2 sm:px-4 font-semibold text-gray-900">Overage Cost</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-gray-700 text-xs">1,000 RWF/GB</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-gray-700 text-xs">500 RWF/GB</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-gray-700">Custom</td>
                </tr>
                <tr>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 font-semibold text-gray-900">Hard Limit</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-red-600 font-semibold">3 GB</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-green-600">Auto-scales</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-green-600">Negotiated</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="py-2 sm:py-4 px-2 sm:px-4 font-semibold text-gray-900">Backups</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-gray-700">Weekly</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-gray-700">Daily</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-gray-700">Hourly</td>
                </tr>
                <tr>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 font-semibold text-gray-900 text-xs sm:text-base">Uptime SLA</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-gray-700 text-xs">Best effort</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-gray-700">99.5%</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-gray-700">99.95%</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="py-2 sm:py-4 px-2 sm:px-4 font-semibold text-gray-900 text-xs sm:text-base">CDN Distribution</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center">—</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-green-600 font-bold">✓</td>
                  <td className="py-2 sm:py-4 px-2 sm:px-4 text-center text-green-600 font-bold">✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Enterprise/Partner Section */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-lg p-6 sm:p-8 text-white mb-12 sm:mb-16 mx-2 sm:mx-0">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Partner Program</h2>
            <p className="text-base sm:text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
              Optimized for publishing 100+ apps. Includes custom storage, enterprise support, and revenue share negotiations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-center mb-6 sm:mb-8">
            <div>
              <div className="text-xl sm:text-2xl font-bold mb-2">5–8% Revenue Share</div>
              <div className="opacity-90 text-sm sm:text-base">Or fixed annual contract (300,000+ RWF/year)</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold mb-2">100–500 GB Storage</div>
              <div className="opacity-90 text-sm sm:text-base">Negotiated per contract</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold mb-2">24/7 Support</div>
              <div className="opacity-90 text-sm sm:text-base">Dedicated account manager</div>
            </div>
          </div>

          <div className="text-center">
            <button className="bg-white text-gray-900 px-6 sm:px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors text-sm sm:text-base">
              Contact Partner Sales
            </button>
          </div>
        </div>

        {/* Key Features Highlight */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16 px-2 sm:px-0">
          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-lg">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
              <HardDrive className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
              Transparent Storage Pricing
            </h3>
            <p className="text-sm sm:text-base text-gray-700 mb-3">
              No hidden fees. Overage costs clearly displayed. You'll be notified at 80% capacity before any charges apply. Pro plan storage auto-scales monthly.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
              <li>✓ Includes app binary + user data backups</li>
              <li>✓ Daily/hourly automated backups</li>
              <li>✓ SSL certificates & CDN on Pro+</li>
            </ul>
          </div>

          <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded-lg">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-green-600" />
              Revenue Share Transparency
            </h3>
            <p className="text-sm sm:text-base text-gray-700 mb-3">
              Keep more of your revenue. Higher tiers = better revenue share. Free to Pro saves you 5% on every sale.
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
              <li>✓ Free: 15% | Pro: 10% | Partner: 5–8%</li>
              <li>✓ Monthly payouts (no minimum)</li>
              <li>✓ Detailed analytics dashboard</li>
            </ul>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-lg shadow-lg p-4 sm:p-8 mx-2 sm:mx-0 mb-12 sm:mb-16">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-4">Frequently Asked Questions</h2>
            <p className="text-sm sm:text-base text-gray-600">Everything you need to know about our pricing</p>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-4 sm:pb-6 last:border-b-0">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-sm sm:text-base text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 sm:mt-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 sm:p-12 mx-2 sm:mx-0">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">Ready to Publish Your App?</h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto">
            Join 1000+ developers publishing apps on IRU App Hub. Transparent pricing. No hidden fees. Start free today.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2">
            <button
              onClick={() => navigate('/payment')}
              className="border-2 border-gray-300 text-gray-700 px-6 sm:px-8 py-3 rounded-lg font-semibold hover:border-gray-400 transition-all text-sm sm:text-base"
            >
              View Documentation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
