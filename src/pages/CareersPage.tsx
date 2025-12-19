import { ArrowLeft, MapPin, Clock, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CareersPage() {
  const navigate = useNavigate();

  const jobOpenings = [
    {
      title: "Senior Software Engineer",
      location: "Remote",
      type: "Full-time",
      department: "Engineering"
    },
    {
      title: "Product Manager",
      location: "San Francisco, CA",
      type: "Full-time",
      department: "Product"
    },
    {
      title: "UX/UI Designer",
      location: "Remote",
      type: "Full-time",
      department: "Design"
    },
    {
      title: "DevOps Engineer",
      location: "New York, NY",
      type: "Full-time",
      department: "Engineering"
    },
    {
      title: "Customer Success Manager",
      location: "Remote",
      type: "Full-time",
      department: "Support"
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
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Join Our Team</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Help us build the future of app discovery and distribution. We're looking for passionate
              individuals ready to make an impact.
            </p>
          </div>

          <div className="mb-12">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Why Work at IRU App Hub?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <Users className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Collaborative Culture</h3>
                <p className="text-gray-600 text-sm">
                  Work with a diverse team of talented individuals who share your passion for innovation.
                </p>
              </div>

              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <Clock className="h-8 w-8 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Work-Life Balance</h3>
                <p className="text-gray-600 text-sm">
                  Flexible schedules and remote work options to help you maintain a healthy work-life balance.
                </p>
              </div>

              <div className="text-center p-6 bg-gray-50 rounded-lg">
                <MapPin className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 mb-2">Global Impact</h3>
                <p className="text-gray-600 text-sm">
                  Your work will reach millions of users worldwide, making a real difference in people's lives.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Open Positions</h2>
            <div className="space-y-4">
              {jobOpenings.map((job, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6 hover:border-blue-300 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                    <span className="text-sm text-gray-500">{job.department}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {job.location}
                    </span>
                    <span className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {job.type}
                    </span>
                  </div>
                  <button className="mt-4 bg-gradient-to-r from-[#3b82f6] to-[#f97316] text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition-all text-sm">
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 p-6 bg-gray-50 rounded-lg">
            <h2 className="text-xl font-semibold text-gray-900 mb-3">Don't see the perfect role?</h2>
            <p className="text-gray-600 mb-4">
              We're always interested in meeting talented individuals. Send us your resume and let us know how you can contribute to our mission.
            </p>
            <button className="bg-gradient-to-r from-[#3b82f6] to-[#f97316] text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all">
              Send Resume
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
