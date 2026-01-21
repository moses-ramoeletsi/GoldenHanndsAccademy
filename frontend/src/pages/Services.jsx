import React from 'react'

// Services Page
const Services = () => {
  const services = [
    { name: 'Hair Styling', desc: 'Expert cuts, coloring, and styling for all hair types', price: 'From $50' },
    { name: 'Braiding', desc: 'Beautiful braids including box braids, cornrows, and more', price: 'From $80' },
    { name: 'Nail Services', desc: 'Manicures, pedicures, nail art, and extensions', price: 'From $30' },
    { name: 'Professional Makeup', desc: 'Bridal, special events, and everyday makeup', price: 'From $60' },
    { name: 'Facial Treatments', desc: 'Deep cleansing, anti-aging, and rejuvenating facials', price: 'From $70' },
    { name: 'Massage Therapy', desc: 'Relaxing and therapeutic massage treatments', price: 'From $65' }
  ];
  
  return (
    <div className="pt-32 pb-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-center mb-6">Our <span className="text-yellow-500">Services</span></h1>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
          Experience luxury beauty treatments delivered by our expert professionals in a relaxing, upscale environment.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:scale-105">
              <div className="h-48 bg-gradient-to-br from-yellow-400 to-yellow-600"></div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.desc}</p>
                <div className="flex justify-between items-center">
                  <span className="text-yellow-500 font-bold text-lg">{service.price}</span>
                  <button className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services