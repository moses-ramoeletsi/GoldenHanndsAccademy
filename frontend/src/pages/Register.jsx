import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useSearchParams } from 'react-router-dom';

// Match the API URL from your admin store
const API_BASE_URL = import.meta.env.PROD
  ? "https://golden-hands-admin-server.vercel.app"
  : "http://localhost:5000";

const Register = () => {
   const [searchParams] = useSearchParams();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    contact: '',
    program: searchParams.get('course') || '', 
    nextOfKinName: '',
    nextOfKinContact: ''
  });
  
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ Updated to exactly match the backend enum validation
  const programs = [
    'Hair Care and Styling',
    'Nail Technology'
  ];

    const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 1. Check for empty required fields
    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim() || 
        !formData.contact.trim() || !formData.address.trim() || !formData.program || 
        !formData.nextOfKinName.trim() || !formData.nextOfKinContact.trim()) {
      toast.error("Please fill in all required fields.");
      return;
    }

    // 2. Validate Email Format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    // 3. Validate Lesotho Phone Format (Contact)
    // Allows: 51234567, +266 5123 4567, 26651234567, 6123 4567
    const lesothoPhoneRegex = /^(?:\+266|266)?\s*[256]\d{3}\s*\d{4}$/;
    if (!lesothoPhoneRegex.test(formData.contact)) {
      toast.error("Please enter a valid Lesotho phone number (e.g., 5XXX XXXX or +266 5XXX XXXX).");
      return;
    }

    // 4. Validate Lesotho Phone Format (Next of Kin)
    if (!lesothoPhoneRegex.test(formData.nextOfKinContact)) {
      toast.error("Please enter a valid Lesotho phone number for Next of Kin.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim().toLowerCase(),
        contacts: formData.contact.replace(/\s+/g, ''), // Remove spaces for backend
        address: formData.address.trim(),
        program: formData.program,
        nextOfKinName: formData.nextOfKinName.trim(),
        nextOfKinContacts: formData.nextOfKinContact.replace(/\s+/g, '')
      };

      const response = await fetch(`${API_BASE_URL}/api/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        toast.success('Registration submitted successfully! We will contact you soon.');
        localStorage.setItem('gh_last_booking_email', formData.email);
        setFormData({ firstName: '', lastName: '', email: '', address: '', contact: '', program: '', nextOfKinName: '', nextOfKinContact: '' });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        toast.error(data.message || 'Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">
          Student <span className="text-yellow-500">Registration</span>
        </h1>
        <p className="text-xl text-gray-600 text-center mb-12">
          Start your journey to becoming a beauty professional. Complete the form below to register for your chosen program.
        </p>

        <div className="bg-white rounded-xl shadow-xl p-6 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div>
              <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-b-2 border-yellow-500 pb-2">Personal Information</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">First Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none transition"
                    placeholder="Enter your first name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Last Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none transition"
                    placeholder="Enter your last name"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Email Address <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none transition"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Contact Number <span className="text-red-500">*</span></label>
                  <input
                    type="tel"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none transition"
                    placeholder="+266 5555 1234"
                    required
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-semibold mb-2 text-gray-700">Physical Address <span className="text-red-500">*</span></label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows="3"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none transition"
                  placeholder="Enter your complete address"
                  required
                ></textarea>
              </div>
            </div>

            {/* Program Selection */}
            <div>
              <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-b-2 border-yellow-500 pb-2">Program Selection</h2>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Choose Your Program <span className="text-red-500">*</span></label>
                <select
                  name="program"
                  value={formData.program}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none bg-white transition"
                  required
                >
                  <option value="">Select a program</option>
                  {programs.map((program, idx) => (
                    <option key={idx} value={program}>{program}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Next of Kin Information */}
            <div>
              <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-b-2 border-yellow-500 pb-2">Next of Kin Details</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Next of Kin Name <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="nextOfKinName"
                    value={formData.nextOfKinName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none transition"
                    placeholder="Full name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Next of Kin Contact <span className="text-red-500">*</span></label>
                  <input
                    type="tel"
                    name="nextOfKinContact"
                    value={formData.nextOfKinContact}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none transition"
                    placeholder="+266 5555 1234"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-yellow-500 text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition transform hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none shadow-lg flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  'Submit Registration'
                )}
              </button>
              <p className="text-center text-sm text-gray-500 mt-4">
                * All fields are required
              </p>
            </div>
          </form>
        </div>

        <div className="mt-12 bg-gray-900 text-white rounded-xl p-8 text-center shadow-lg">
          <h3 className="text-2xl font-bold mb-4">Need Help?</h3>
          <p className="text-gray-300 mb-4">Have questions about our programs or the registration process?</p>
          <p className="text-yellow-500 font-semibold">Call us at +266 68319200 or email goldenhandsgnk@gmail.com</p>
        </div>
      </div>
    </div>
  );
};

export default Register;