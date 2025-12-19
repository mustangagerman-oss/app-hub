import { ArrowLeft, Calendar, User, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function NewsPage() {
  const navigate = useNavigate();

  const newsItems = [
    {
      id: 1,
      title: "IRU App Hub Launches Revolutionary Cross-Platform App Discovery",
      excerpt: "We're excited to announce our new AI-powered recommendation system that learns from your preferences to suggest the perfect apps across all your devices.",
      date: "2025-01-20",
      author: "Sarah Chen",
      category: "Product Update",
      readTime: "3 min read",
      featured: true,
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop"
    },
    {
      id: 2,
      title: "New Partnership with Major Tech Companies Expands App Catalog",
      excerpt: "We've partnered with leading software companies to bring you an even wider selection of premium applications with exclusive discounts.",
      date: "2025-01-18",
      author: "Mike Johnson",
      category: "Partnership",
      readTime: "4 min read",
      featured: false,
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop"
    },
    {
      id: 3,
      title: "Security Enhancements: Your Data Privacy is Our Priority",
      excerpt: "Learn about our latest security measures and how we're protecting user data with end-to-end encryption and advanced threat detection.",
      date: "2025-01-15",
      author: "Alex Rivera",
      category: "Security",
      readTime: "5 min read",
      featured: false,
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop"
    },
    {
      id: 4,
      title: "Mobile App Redesign: Better Experience on the Go",
      excerpt: "Our mobile app has been completely redesigned with a focus on speed, usability, and offline functionality.",
      date: "2025-01-12",
      author: "Emma Davis",
      category: "Mobile",
      readTime: "3 min read",
      featured: false,
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop"
    },
    {
      id: 5,
      title: "Community Spotlight: Meet Our Top Contributors",
      excerpt: "Celebrating the amazing developers and users who make IRU App Hub a vibrant community.",
      date: "2025-01-10",
      author: "James Wilson",
      category: "Community",
      readTime: "6 min read",
      featured: false,
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop"
    },
    {
      id: 6,
      title: "Future Roadmap: What's Coming Next",
      excerpt: "Get a sneak peek at our upcoming features including AI-powered app suggestions and enhanced collaboration tools.",
      date: "2025-01-08",
      author: "Lisa Thompson",
      category: "Roadmap",
      readTime: "7 min read",
      featured: false,
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop"
    }
  ];

  const categories = ["All", "Product Update", "Partnership", "Security", "Mobile", "Community", "Roadmap"];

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

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Latest News & Updates</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed about the latest developments, product updates, and exciting news from IRU App Hub.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 rounded-full bg-white border border-gray-300 text-gray-700 hover:border-blue-500 hover:text-blue-600 transition-colors"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured News */}
        {newsItems.filter(item => item.featured).map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden mb-12">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8">
                <div className="flex items-center mb-4">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                    {item.category}
                  </span>
                  <span className="ml-4 text-gray-500 text-sm">Featured</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h2>
                <p className="text-gray-600 mb-6">{item.excerpt}</p>
                <div className="flex items-center text-sm text-gray-500 mb-6">
                  <User className="h-4 w-4 mr-1" />
                  <span className="mr-4">{item.author}</span>
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="mr-4">{new Date(item.date).toLocaleDateString()}</span>
                  <span>{item.readTime}</span>
                </div>
                <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center">
                  Read Full Article
                  <ExternalLink className="h-4 w-4 ml-2" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.filter(item => !item.featured).map((item) => (
            <article key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs font-medium">
                    {item.category}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{item.excerpt}</p>
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <User className="h-4 w-4 mr-1" />
                  <span className="mr-3">{item.author}</span>
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>{new Date(item.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{item.readTime}</span>
                  <button className="text-blue-600 hover:text-blue-800 font-medium transition-colors flex items-center">
                    Read More
                    <ExternalLink className="h-4 w-4 ml-1" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white text-center mt-16">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-6 opacity-90">
            Get the latest news and updates delivered straight to your inbox.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
