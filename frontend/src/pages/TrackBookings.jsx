import React, { useState, useEffect } from 'react';
import { Search, Calendar, Clock, Mail, CheckCircle2, XCircle, AlertCircle, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.PROD ? "https://golden-hands-admin-server.vercel.app" : "http://localhost:5000";

const TrackBookings = () => {
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Auto-fill email if they booked recently (saved in localStorage)
  useEffect(() => {
    const savedEmail = localStorage.getItem('gh_last_booking_email');
    if (savedEmail) {
      setEmail(savedEmail);
    }
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/bookings/my-bookings?email=${encodeURIComponent(email)}`);
      const data = await res.json();
      
      if (data.success) {
        setBookings(data.data);
        if (data.data.length === 0) {
          toast.error("No bookings found for this email.");
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case 'Confirmed': return { icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200', badge: 'bg-blue-100 text-blue-800' };
      case 'Completed': return { icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50 border-green-200', badge: 'bg-green-100 text-green-800' };
      case 'Cancelled': return { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50 border-red-200', badge: 'bg-red-100 text-red-800' };
      default: return { icon: AlertCircle, color: 'text-yellow-600', bg: 'bg-yellow-50 border-yellow-200', badge: 'bg-yellow-100 text-yellow-800' }; // Pending
    }
  };

  return (
    <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Track <span className="text-yellow-500">My Booking</span>
        </h1>
        <p className="text-lg text-gray-600 text-center mb-10">
          Enter the email address you used to book your appointment to view your status.
        </p>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-10 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Mail className="absolute left-3 top-3.5 text-gray-400" size={20} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:border-yellow-500 focus:ring-2 focus:ring-yellow-100 focus:outline-none transition"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="bg-black text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-800 transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Search size={20} />}
            Search
          </button>
        </form>

        {/* Results */}
        {hasSearched && !isLoading && (
          <div className="space-y-4">
            {bookings.length > 0 ? (
              bookings.map((booking) => {
                const config = getStatusConfig(booking.status);
                const StatusIcon = config.icon;
                
                return (
                  <div key={booking._id} className={`bg-white rounded-xl border p-6 shadow-sm hover:shadow-md transition ${config.bg}`}>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-full bg-white shadow-sm ${config.color}`}>
                          <StatusIcon size={24} />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{booking.service}</h3>
                          <p className="text-sm text-gray-600 mt-1 flex items-center gap-4 flex-wrap">
                            <span className="flex items-center gap-1"><Calendar size={14}/> {new Date(booking.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
                            <span className="flex items-center gap-1"><Clock size={14}/> {booking.time}</span>
                          </p>
                          {booking.notes && <p className="text-sm text-gray-500 italic mt-2">Note: "{booking.notes}"</p>}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${config.badge}`}>
                          {booking.status}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                <Search className="mx-auto text-gray-300 mb-4" size={48} />
                <h3 className="text-lg font-semibold text-gray-900">No bookings found</h3>
                <p className="text-gray-500 mt-1">We couldn't find any appointments associated with this email.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackBookings;