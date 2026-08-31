import React, { useState } from 'react';
import { Phone, Mail, MapPin, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const LAT = -30.113454;
const LNG = 28.678796;
const API_BASE_URL = import.meta.env.PROD ? "https://golden-hands-admin-server.vercel.app" : "http://localhost:5000";

const Contacts = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

   const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 1. Required fields check
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }

    // 2. Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/contacts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          message: formData.message.trim()
        })
      });
      const data = await res.json();
      
      if (data.success) {
        toast.success("Message sent successfully! We will get back to you soon.");
        setFormData({ name: '', email: '', message: '' });
      } else {
        toast.error(data.message || "Failed to send message");
      }
    } catch (error) {
      toast.error("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-center mb-6">
          Get In <span className="text-yellow-500">Touch</span>
        </h1>
        <p className="text-xl text-gray-600 text-center mb-16">
          Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100 focus:outline-none transition"
                placeholder="Your full name"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100 focus:outline-none transition"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows="6"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100 focus:outline-none transition"
                placeholder="How can we help?"
                required
              />
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting} 
              className="w-full bg-yellow-500 text-black px-6 py-4 rounded-full font-semibold hover:bg-yellow-400 transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : null}
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>

          {/* Contact Info + Map */}
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <div className="flex items-start gap-4 mb-6">
                <MapPin className="text-yellow-500 flex-shrink-0 mt-1" size={24} />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-2">Visit Us</h3>
                  <p className="text-gray-600">Ntate Mokoma Building<br />Qacha's Nek, Lesotho</p>
                </div>
              </div>

              <div className="mb-6 w-full rounded-xl overflow-hidden shadow-sm border border-gray-200">
                <div className="relative w-full pb-[56.25%]">
                  <iframe
                    title="Golden Hands Academy Location"
                    src={`https://www.google.com/maps?q=${LAT},${LNG}&z=17&output=embed`}
                    className="absolute inset-0 w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="flex items-start gap-4 mb-6">
                <Phone className="text-yellow-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Call Us</h3>
                  <p className="text-gray-600">+266 68319200</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="text-yellow-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Email Us</h3>
                  <p className="text-gray-600">goldenhandsgnk@gmail.com</p>
                </div>
              </div>
            </div>

            {/* <div className="bg-black text-white p-6 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg mb-4">Follow Us</h3>
              {/* <div className="flex gap-4">
                <a href="#" className="bg-yellow-500 text-black p-3 rounded-full hover:bg-yellow-400 transition" aria-label="Facebook">
                  <Facebook size={20} />
                </a>
                <a href="#" className="bg-yellow-500 text-black p-3 rounded-full hover:bg-yellow-400 transition" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="#" className="bg-yellow-500 text-black p-3 rounded-full hover:bg-yellow-400 transition" aria-label="Twitter">
                  <Twitter size={20} />
                </a>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;