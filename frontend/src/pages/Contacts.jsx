import React from 'react'
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter} from 'lucide-react';
import { useState } from 'react';
// Contact Page
const Contacts = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  
  const handleSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      alert('Thank you for contacting us! We will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    } else {
      alert('Please fill in all fields.');
    }
  };
  
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-center mb-6">Get In <span className="text-yellow-500">Touch</span></h1>
        <p className="text-xl text-gray-600 text-center mb-16">
          Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                rows="6"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none"
              ></textarea>
            </div>
            <button onClick={handleSubmit} className="w-full bg-yellow-500 text-black px-6 py-4 rounded-full font-semibold hover:bg-yellow-400 transition">
              Send Message
            </button>
          </div>
          
          <div className="space-y-8">
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-start gap-4 mb-6">
                <MapPin className="text-yellow-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Visit Us</h3>
                  <p className="text-gray-600">Ntate Mokoma Building<br />Qacha's Nek, Lesotho</p>
                </div>
                 <div className="mb-8 w-full h-64 lg:h-96 rounded-xl overflow-hidden shadow-sm border border-slate-100">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d392.0879654487416!2d28.678540815726087!3d-30.113502643587395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sls!4v1769061486201!5m2!1sen!2sls" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen="" 
                    loading="lazy"
                    title="AlphaPrinting Location"
                  ></iframe>
                </div>
              </div>
              
              <div className="flex items-start gap-4 mb-6">
                <Phone className="text-yellow-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Call Us</h3>
                  <p className="text-gray-600">+266 68319200</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 mb-6">
                <Mail className="text-yellow-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Email Us</h3>
                  <p className="text-gray-600">info@goldenhandsacademy.com</p>
                </div>
              </div>
            </div>
            
            <div className="bg-black text-white p-6 rounded-lg">
              <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#" className="bg-yellow-500 text-black p-3 rounded-full hover:bg-yellow-400 transition">
                  <Facebook size={24} />
                </a>
                <a href="#" className="bg-yellow-500 text-black p-3 rounded-full hover:bg-yellow-400 transition">
                  <Instagram size={24} />
                </a>
                <a href="#" className="bg-yellow-500 text-black p-3 rounded-full hover:bg-yellow-400 transition">
                  <Twitter size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts