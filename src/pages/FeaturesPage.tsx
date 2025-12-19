import { ArrowLeft, Zap, Shield, Globe, Smartphone, Search, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function FeaturesPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Globe,
      title: "Cross-Platform Compatibility",
      description: "Find apps that work seamlessly across Windows, macOS, Android, iOS, and Linux. No more compatibility headaches.",
      color: "text-blue-600"
    },
    {
      icon: Search,
      title: "Smart Discovery",
      description: "Our intelligent search and recommendation system helps you find the perfect apps for your needs and preferences.",
      color: "text-green-600"
    },
    {
      icon: Shield,
      title: "Verified Security",
      description: "Every app in our catalog undergoes rigorous security testing to ensure your data and privacy are protected.",
      color: "text-purple-600"
    },
    {
      icon: Zap,
      title: "Lightning Fast Downloads",
      description: "Experience blazing-fast download speeds with our global CDN and optimized delivery network.",
      color: "text-yellow-600"
    },
    {
      icon: Smartphone,
      title: "Mobile Optimized",
      description: "Manage your apps on-the-go with our fully responsive mobile interface and dedicated mobile apps.",
      color: "text-red-600"
    },
    {
      icon: Heart,
      title: "Personalized Experience",
      description: "Get tailored recommendations based on your usage patterns, preferences, and device ecosystem.",
      color: "text-pink-600"
    }
  ];

  const benefits = [
    {
      title: "One-Stop Solution",
      description: "Access thousands of apps from a single, unified platform instead of multiple app stores.",
      icon: "🎯"
    },
    {
      title: "Cost Effective",
      description: "Save money with our competitive pricing and frequent promotions on premium applications.",
      icon: "💰"
    },
    {
      title: "Expert Curation",
      description: "Our team of experts carefully selects and reviews apps to ensure quality and reliability.",
      icon: "⭐"
    },
    {
      title: "24/7 Support",
      description: "Get help whenever you need it with our round-the-clock customer support team.",
      icon: "🛟"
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

        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Powerful Features for Modern Users</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover what makes IRU App Hub the ultimate destination for discovering,
            downloading, and managing your favorite applications.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gray-100 mb-4 ${feature.color}`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose IRU App Hub?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Join millions of users who trust IRU App Hub for their software needs.
              Here's what sets us apart from the competition.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="text-4xl">{benefit.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Trusted by Millions Worldwide</h2>
            <p className="text-xl opacity-90">Join a growing community of satisfied users</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">500K+</div>
              <div className="opacity-90">Active Users</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">50M+</div>
              <div className="opacity-90">App Downloads</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">10K+</div>
              <div className="opacity-90">Apps Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">99.9%</div>
              <div className="opacity-90">Uptime</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Experience the Difference?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Start exploring our vast collection of apps and discover new possibilities for your digital life.
          </p>
          <div className="space-x-4">
            <button
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-[#3b82f6] to-[#f97316] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Browse Apps
            </button>
            <button
              onClick={() => navigate('/about')}
              className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:border-gray-400 transition-all"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
