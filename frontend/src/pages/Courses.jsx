import React from 'react';
import { Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
const Courses = () => {
  const courses = [
    { name: 'Certificate in Hair Care and Styling', duration: '6 months', desc: 'Master cutting, coloring, styling, and salon management. Comprehensive training in all aspects of professional hairdressing.', available: true },
    { name: 'Nail Technology', duration: '3 months', desc: 'Learn manicures, pedicures, nail art, and extensions. Complete training for professional nail technicians.', available: true },
    { name: 'Makeup Artistry', duration: '4 months', desc: 'Professional makeup for all occasions and skin types', available: false },
    { name: 'Beauty Therapy', duration: '6 months', desc: 'Comprehensive skincare, facials, and spa treatments', available: false },
    { name: 'Braiding Specialist', duration: '2 months', desc: 'Master all braiding techniques and protective styles', available: false },
    { name: 'Bridal Beauty Package', duration: '3 months', desc: 'Specialized training for bridal makeup and styling', available: false }
  ];
  
  return (
    <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-center mb-6">Professional <span className="text-yellow-500">Courses</span></h1>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
          Launch your beauty career with our industry-recognized certification programs taught by experienced professionals.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, idx) => (
            <div key={idx} className={`bg-white rounded-xl overflow-hidden shadow-lg border-2 transition-all duration-300 ${
              course.available ? 'border-gray-100 hover:border-yellow-500 hover:shadow-xl hover:-translate-y-1' : 'border-gray-200 opacity-75'
            }`}>
              <div className={`text-white p-6 ${
                course.available ? 'bg-gradient-to-br from-black to-gray-800' : 'bg-gradient-to-br from-gray-600 to-gray-700'
              }`}>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-semibold flex-1 leading-tight">{course.name}</h3>
                  {!course.available && (
                    <span className="bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-full ml-2 shrink-0">
                      SOON
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 text-yellow-500 mt-4">
                  <Clock size={18} />
                  <span className="font-medium">{course.duration}</span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">{course.desc}</p>
                {course.available ? (
                  <Link 
                    // ✅ Pass the course name in the URL so the Register page can auto-select it
                    to={`/register?course=${encodeURIComponent(course.name)}`}
                    className="w-full bg-yellow-500 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-400 transition flex items-center justify-center gap-2 group"
                  >
                    Enroll Now <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <button className="w-full bg-gray-200 text-gray-500 px-6 py-3 rounded-full font-semibold cursor-not-allowed flex items-center justify-center gap-2">
                    Not Available Yet
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-black text-white rounded-2xl p-8 md:p-12 text-center shadow-xl">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl text-gray-300 mb-2">Enroll in our Certificate in Hair Care and Styling or Nail Technology courses today!</p>
          <p className="text-gray-400 mb-8">More exciting programs launching soon - stay tuned!</p>
          <Link 
            to="/register"
            className="inline-block bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-400 transition transform hover:scale-105 shadow-lg"
          >
            Register Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Courses;