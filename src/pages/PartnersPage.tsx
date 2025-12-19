import { ArrowLeft, ExternalLink, Award, Users, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function PartnersPage() {
  const navigate = useNavigate();

  const partners = [
    {
      name: "Microsoft",
      logo: "https://cdn-icons-png.flaticon.com/512/732/732221.png",
      description: "Strategic partnership for Windows app integration and development tools.",
      type: "Technology Partner",
      since: "2020"
    },
    {
      name: "Adobe",
      logo: "https://cdn-icons-png.flaticon.com/512/5968/5968520.png",
      description: "Creative suite integration and exclusive offers for designers and creators.",
      type: "Creative Partner",
      since: "2021"
    },
    {
      name: "Google",
      logo: "https://cdn-icons-png.flaticon.com/512/2702/2702602.png",
      description: "Android ecosystem integration and cross-platform app development support.",
      type: "Platform Partner",
      since: "2020"
    },
    {
      name: "Apple",
      logo: "https://cdn-icons-png.flaticon.com/512/0/747.png",
      description: "iOS and macOS app distribution partnership with seamless integration.",
      type: "Platform Partner",
      since: "2021"
    },
    {
      name: "Unity Technologies",
      logo: "https://cdn-icons-png.flaticon.com/512/5969/5969294.png",
      description: "Game development tools and Unity engine integration for game creators.",
      type: "Developer Partner",
      since: "2022"
    },
    {
      name: "JetBrains",
      logo: "https://cdn-icons-png.flaticon.com/512/906/906324.png",
      description: "Integrated development environment tools and coding productivity solutions.",
      type: "Developer Partner",
      since: "2021"
    }
  ];

  const benefits = [
    {
      icon: Award,
      title: "Exclusive Access",
      description: "Get early access to beta versions and exclusive features from our partners."
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Access dedicated support channels and communities from partner companies."
    },
    {
      icon: TrendingUp,
      title: "Special Pricing",
      description: "Enjoy exclusive discounts and special pricing on premium partner applications."
    }
  ];

  const stats = [
    { number: "50+", label: "Partner Companies" },
    { number: "1000+", label: "Integrated Apps" },
    { number: "500K+", label: "Users Benefiting" },
    { number: "99%", label: "Uptime Guarantee" }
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Trusted Partners</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We collaborate with industry leaders to bring you the best apps and services.
            Discover the companies that make IRU App Hub possible.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {partners.map((partner, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="w-12 h-12 mr-4 rounded-lg"
                />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{partner.name}</h3>
                  <span className="text-sm text-blue-600 font-medium">{partner.type}</span>
                </div>
              </div>
              <p className="text-gray-600 mb-4">{partner.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Partner since {partner.since}</span>
                <button className="text-blue-600 hover:text-blue-800 transition-colors flex items-center text-sm font-medium">
                  Learn More
                  <ExternalLink className="h-4 w-4 ml-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Partner Benefits</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our partnerships bring exclusive benefits and enhanced experiences for our users.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                  <benefit.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Partnership Program */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Become a Partner</h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Join our growing ecosystem of partners and reach millions of users worldwide.
              We're always looking for innovative companies to collaborate with.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold mb-2">Technology Partners</div>
              <div className="opacity-90 text-sm">App developers and software companies</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-2">Platform Partners</div>
              <div className="opacity-90 text-sm">Operating system and platform providers</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-2">Service Partners</div>
              <div className="opacity-90 text-sm">Cloud services and infrastructure providers</div>
            </div>
          </div>

          <div className="text-center mt-8">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Apply for Partnership
            </button>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Experience the Power of Partnerships</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Our strategic partnerships ensure you get access to the best apps and services
            from industry-leading companies.
          </p>
          <button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-[#3b82f6] to-[#f97316] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            Explore Partner Apps
          </button>
        </div>
      </div>
    </div>
  );
}
