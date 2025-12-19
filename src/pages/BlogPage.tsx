import { ArrowLeft, Calendar, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function BlogPage() {
  const navigate = useNavigate();

  const blogPosts = [
    {
      title: "The Future of Cross-Platform App Development",
      excerpt: "Exploring how modern development tools are breaking down platform barriers and enabling seamless app experiences across devices.",
      author: "Sarah Chen",
      date: "2025-01-15",
      readTime: "5 min read"
    },
    {
      title: "Security Best Practices for App Distribution",
      excerpt: "Learn about the essential security measures we implement to ensure safe and trustworthy app downloads for our users.",
      author: "Mike Johnson",
      date: "2025-01-10",
      readTime: "7 min read"
    },
    {
      title: "Building a Developer Community",
      excerpt: "How we're fostering collaboration and innovation among developers to create better apps for everyone.",
      author: "Alex Rivera",
      date: "2025-01-05",
      readTime: "4 min read"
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
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">IRU App Hub Blog</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Insights, updates, and stories from the world of app development and distribution.
            </p>
          </div>

          <div className="space-y-8">
            {blogPosts.map((post, index) => (
              <article key={index} className="border-b border-gray-200 pb-8 last:border-b-0">
                <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors cursor-pointer">
                  {post.title}
                </h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center text-sm text-gray-500 space-x-4">
                  <span className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {post.author}
                  </span>
                  <span className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(post.date).toLocaleDateString()}
                  </span>
                  <span>{post.readTime}</span>
                </div>
                <button className="mt-4 text-blue-600 hover:text-blue-800 font-medium transition-colors">
                  Read More →
                </button>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              Want to stay updated with our latest posts?
            </p>
            <div className="flex justify-center space-x-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-gradient-to-r from-[#3b82f6] to-[#f97316] text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
