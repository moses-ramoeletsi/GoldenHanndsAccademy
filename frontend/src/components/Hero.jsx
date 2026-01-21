import React from 'react'

const Hero = ({ setCurrentPage }) => {
  return (
    <div className="relative bg-gradient-to-r from-black via-gray-900 to-black text-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Golden Hands <span className="text-yellow-500">Academy</span>
          </h1>
          <p className="text-2xl md:text-3xl mb-8 text-gray-300">
            Where Beauty Meets Excellence
          </p>
          <p className="text-lg md:text-xl mb-12 text-gray-400 max-w-3xl mx-auto">
            Professional beauty training and premium salon services. Transform your passion into a career or treat yourself to luxury beauty treatments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setCurrentPage('Register')}
              className="bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-400 transition transform hover:scale-105"
            >
              Register Now
            </button>
            <button
              onClick={() => setCurrentPage('Contact')}
              className="bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold hover:bg-yellow-400 transition transform hover:scale-105"
            >
              Book Appointment
            </button>
            <button
              onClick={() => setCurrentPage('Courses')}
              className="border-2 border-yellow-500 text-yellow-500 px-8 py-4 rounded-full font-semibold hover:bg-yellow-500 hover:text-black transition transform hover:scale-105"
            >
              View Courses
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero