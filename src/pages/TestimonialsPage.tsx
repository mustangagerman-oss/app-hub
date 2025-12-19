import { ArrowLeft, Star, Quote } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TestimonialsPage() {
  const navigate = useNavigate();

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Developer",
      company: "TechCorp",
      rating: 5,
      review: "IRU App Hub has revolutionized how I discover and manage my development tools. The cross-platform compatibility is incredible - I can find apps for Windows, macOS, and even my mobile devices all in one place.",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Michael Chen",
      role: "IT Manager",
      company: "Global Solutions Inc.",
      rating: 5,
      review: "As an IT manager, I need reliable software solutions across multiple platforms. IRU App Hub's curated catalog and easy installation process has saved our team countless hours.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Emily Rodriguez",
      role: "Graphic Designer",
      company: "Creative Studio",
      rating: 5,
      review: "The variety of creative tools available on IRU App Hub is amazing. From photo editors to design software, everything I need is just a click away. The platform recommendations are spot-on!",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "David Kim",
      role: "Startup Founder",
      company: "InnovateLab",
      rating: 5,
      review: "For our startup, finding cost-effective software solutions was crucial. IRU App Hub not only helped us discover great tools but also provided insights into which apps work best for different team sizes.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Lisa Thompson",
      role: "Educator",
      company: "City University",
      rating: 5,
      review: "My students love using IRU App Hub to find educational software. The platform's focus on safety and quality makes it perfect for academic environments.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "James Wilson",
      role: "Freelance Photographer",
      company: "Wilson Photography",
      rating: 5,
      review: "The photo editing and design apps on IRU App Hub have elevated my work to new heights. The seamless integration across my devices is a game-changer for my workflow.",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    }
  ];

  const stats = [
    { number: "500K+", label: "Happy Users" },
    { number: "4.9/5", label: "Average Rating" },
    { number: "50M+", label: "App Downloads" },
    { number: "98%", label: "Satisfaction Rate" }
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">What Our Users Say</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what thousands of users around the world
            have to say about their experience with IRU App Hub.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-sm text-gray-500">{testimonial.company}</p>
                </div>
              </div>

              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              <div className="relative">
                <Quote className="h-8 w-8 text-gray-300 absolute -top-2 -left-2" />
                <p className="text-gray-700 italic pl-6">"{testimonial.review}"</p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Join Thousands of Satisfied Users</h2>
          <p className="text-xl mb-6 opacity-90">
            Experience the difference that IRU App Hub can make for your productivity and creativity.
          </p>
          <button
            onClick={() => navigate('/')}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Explore Apps Now
          </button>
        </div>
      </div>
    </div>
  );
}
