import React from 'react'
import { ChevronRight } from 'lucide-react';

// About Page
const About = () => {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-center mb-12">About <span className="text-yellow-500">Golden Hands Academy</span></h1>
        
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-semibold mb-6">Our Story</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Golden Hands Academy is a premier beauty training institution and luxury salon dedicated to excellence in the beauty industry. Founded with a vision to empower aspiring beauty professionals and provide top-tier services to our clients.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              We combine professional training with practical salon experience, ensuring our students graduate job-ready while our salon clients receive exceptional treatments from skilled professionals.
            </p>
          </div>
          <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg h-80"></div>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-12 mb-16">
          <h2 className="text-3xl font-semibold mb-6 text-center">Our Mission</h2>
          <p className="text-gray-700 text-lg text-center max-w-4xl mx-auto">
            To provide world-class beauty education and services that transform lives, build successful careers, and enhance natural beauty through expert craftsmanship and innovation.
          </p>
        </div>
        
        <div>
          <h2 className="text-3xl font-semibold mb-8 text-center">Why Choose Golden Hands Academy</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Certified Professional Trainers',
              'State-of-the-Art Facilities',
              'Hands-on Practical Training',
              'Job Placement Assistance',
              'Flexible Learning Schedules',
              'Industry-Recognized Certificates'
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 p-4 bg-white rounded-lg shadow">
                <ChevronRight className="text-yellow-500 flex-shrink-0" />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About