import React from 'react'
import { ChevronRight, Star, Award, Users, Clock } from 'lucide-react';
import Hero from '../components/Hero';
import { Link } from 'react-router-dom';

const Home = ({ setCurrentPage }) => {
  const features = [
    { icon: Award, title: 'Expert Training', desc: 'Learn from industry professionals' },
    { icon: Users, title: 'Premium Services', desc: 'Luxury salon treatments' },
    { icon: Star, title: 'Certified Courses', desc: 'Recognized qualifications' },
    { icon: Clock, title: 'Flexible Schedule', desc: 'Day and evening classes' }
  ];
  
  const testimonials = [
    { name: 'Sarah M.', text: 'The best beauty academy! I learned so much and now run my own salon.', rating: 5 },
    { name: 'Jessica K.', text: 'Amazing service! The staff is professional and skilled.', rating: 5 },
    { name: 'Maria L.', text: 'The makeup course transformed my career. Highly recommend!', rating: 5 }
  ];
  
  return (
    <div className="pt-20">
      <Hero setCurrentPage={setCurrentPage} />
      
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">Why Choose Us</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="text-center p-6 rounded-lg hover:shadow-xl transition">
                <feature.icon className="w-16 h-16 mx-auto mb-4 text-yellow-500" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">Featured Services</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {['Hair Styling', 'Nail Artistry'].map((service, idx) => (
              <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:scale-105">
                <div className="h-48 bg-gradient-to-br from-yellow-500 to-yellow-600"></div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-2">{service}</h3>
                  <p className="text-gray-600 mb-4">Experience luxury beauty treatments with our expert stylists.</p>
                  <button onClick={() => setCurrentPage('Services')} className="text-yellow-500 font-semibold flex items-center hover:gap-2 transition-all">
                    Learn More <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* <section className="py-20 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-16">What Our Clients Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-gray-900 p-8 rounded-lg">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-yellow-500">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}
    </div>
  );
};
export default Home