import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Phone, Mail, X, Loader2, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.PROD ? "https://golden-hands-admin-server.vercel.app" : "http://localhost:5000";

// Define working hours to match backend
const WORKING_HOURS = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

const Services = () => {
  const services = [
    { name: 'Hair Salon Services', desc: 'Expert cuts, coloring, styling and treatments for all hair types', price: 'From M100' },
    { name: 'Nail Services', desc: 'Manicures, pedicures, nail art and professional nail care', price: 'From M150' },
    { name: 'Barber Services', desc: 'Precision cuts, shaves and grooming services for men', price: 'From M80' }
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', date: '', time: '', notes: ''
  });
  
  const [availableSlots, setAvailableSlots] = useState([]);

  // ✅ Fetch available slots when service or date changes
  useEffect(() => {
    if (selectedService && formData.date) {
      fetchAvailableSlots();
    } else {
      setAvailableSlots([]);
      setFormData(prev => ({ ...prev, time: '' })); // Reset time if date/service changes
    }
  }, [selectedService, formData.date]);

  const fetchAvailableSlots = async () => {
    setIsLoadingSlots(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/bookings/available-slots?service=${encodeURIComponent(selectedService)}&date=${formData.date}`);
      const data = await res.json();
      if (data.success) {
        setAvailableSlots(data.data);
      }
    } catch (error) {
      console.error("Error fetching slots:", error);
      toast.error("Failed to load available times");
    } finally {
      setIsLoadingSlots(false);
    }
  };

  const openBookingModal = (serviceName) => {
    setSelectedService(serviceName);
    setIsModalOpen(true);
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    setFormData({ name: '', email: '', phone: '', date: today, time: '', notes: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.date || !formData.time) {
      toast.error("Please fill in all required fields and select a time");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, service: selectedService })
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Booking confirmed successfully!");
        setIsModalOpen(false);
        setFormData({ name: '', email: '', phone: '', date: '', time: '', notes: '' });
        setAvailableSlots([]);
      } else {
        toast.error(data.message || "Failed to submit booking");
      }
    } catch (error) {
      toast.error("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
    if (data.success) {
      toast.success("Booking confirmed successfully!");
      
      // ✅ MAGIC: Save their email so they don't have to type it again on the tracking page
      localStorage.setItem('gh_last_booking_email', formData.email); 
      
      setIsModalOpen(false);
      setFormData({ name: '', email: '', phone: '', date: '', time: '', notes: '' });
      setAvailableSlots([]);
    }
  };

  return (
    <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-center mb-6">Our <span className="text-yellow-500">Services</span></h1>
        <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
          Experience luxury beauty treatments delivered by our expert professionals in a relaxing, upscale environment.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="h-48 bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
                 <span className="text-white text-6xl font-bold opacity-20">{service.name.charAt(0)}</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.desc}</p>
                <div className="flex justify-between items-center">
                  <span className="text-yellow-600 font-bold text-lg">{service.price}</span>
                  <button 
                    onClick={() => openBookingModal(service.name)}
                    className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition flex items-center gap-2"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ UPGRADED BOOKING MODAL WITH DYNAMIC TIME SLOTS */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg max-h-[90vh] flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex-shrink-0 border-b border-gray-200 px-6 py-4 flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-900">Book: {selectedService}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 p-1 rounded-full transition">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Full Name *</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100 focus:outline-none" required />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Email *</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                    <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100 focus:outline-none" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Phone *</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
                    <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100 focus:outline-none" required />
                  </div>
                </div>
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Preferred Date *</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input 
                    type="date" 
                    value={formData.date} 
                    min={new Date().toISOString().split('T')[0]} // Prevent past dates
                    onChange={(e) => setFormData({...formData, date: e.target.value})} 
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100 focus:outline-none" 
                    required 
                  />
                </div>
              </div>

              {/* ✅ DYNAMIC TIME SLOTS */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700 flex items-center gap-2">
                  <Clock size={16} /> Available Time Slots *
                </label>
                
                {isLoadingSlots ? (
                  <div className="flex items-center gap-2 text-gray-500 py-2">
                    <Loader2 className="animate-spin" size={18} /> Checking availability...
                  </div>
                ) : availableSlots.length === 0 && formData.date ? (
                  <div className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">
                    No available slots for this service on this date. Please choose another day.
                  </div>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {WORKING_HOURS.map((slot) => {
                      const isAvailable = availableSlots.includes(slot);
                      const isSelected = formData.time === slot;
                      
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={!isAvailable}
                          onClick={() => setFormData({...formData, time: slot})}
                          className={`py-2 px-1 rounded-lg text-sm font-medium transition-all duration-200 border ${
                            !isAvailable 
                              ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed line-through' 
                              : isSelected 
                                ? 'bg-yellow-500 text-black border-yellow-500 shadow-md transform scale-105' 
                                : 'bg-white text-gray-700 border-gray-300 hover:border-yellow-500 hover:text-yellow-600'
                          }`}
                        >
                          {slot}
                          {isSelected && <CheckCircle2 size={14} className="inline ml-1" />}
                        </button>
                      );
                    })}
                  </div>
                )}
                {!formData.date && (
                  <p className="text-xs text-gray-500 mt-2">Please select a date first to see available times.</p>
                )}
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Additional Notes (Optional)</label>
                <textarea value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} rows="2" className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100 focus:outline-none" placeholder="Any specific requests or allergies..."></textarea>
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button type="submit" disabled={isSubmitting || !formData.time} className="w-full bg-yellow-500 text-black py-3 rounded-lg font-bold hover:bg-yellow-400 transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                  {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : null}
                  {isSubmitting ? 'Confirming...' : 'Confirm Booking'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;