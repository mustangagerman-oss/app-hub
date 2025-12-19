import { Download, Star, TrendingUp } from 'lucide-react';

interface HeroProps {
  activeSection: 'APPS' | 'GAMES' | 'KIDS' | 'PROFILE';
}

export default function Hero({ activeSection }: HeroProps) {
  return (
    <section className="bg-gradient-to-r from-[#3b82f6] via-[#2563eb] to-[#f97316] text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {activeSection === 'KIDS' ? 'Safe Apps for Kids' : activeSection === 'GAMES' ? 'Amazing Games' : 'Welcome to IRU App Hub'}
          </h2>
          <p className="text-xl md:text-2xl text-blue-50 mb-8">
            {activeSection === 'KIDS'
              ? 'Educational and entertaining apps for children'
              : activeSection === 'GAMES'
              ? 'Play the best games on all platforms'
              : 'Download apps for Windows, Mac, Android & iOS'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-4">
              <div className="flex items-center space-x-2">
                <Download className="h-6 w-6" />
                <div className="text-left">
                  <p className="text-2xl font-bold">10B+</p>
                  <p className="text-sm text-blue-100">Downloads</p>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-4">
              <div className="flex items-center space-x-2">
                <Star className="h-6 w-6" />
                <div className="text-left">
                  <p className="text-2xl font-bold">35+</p>
                  <p className="text-sm text-blue-100">Apps</p>
                </div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-6 w-6" />
                <div className="text-left">
                  <p className="text-2xl font-bold">4.6</p>
                  <p className="text-sm text-blue-100">Avg Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
