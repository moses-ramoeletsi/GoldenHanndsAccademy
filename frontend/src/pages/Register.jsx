import React,{useState} from 'react'

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    contact: '',
    program: '',
    nextOfKinName: '',
    nextOfKinContact: ''
  });

  const programs = [
    'Certificate in Hair Care and Styling',
    'Nail Technology'
  ];

  const handleSubmit = () => {
    const requiredFields = ['firstName', 'lastName', 'email', 'address', 'contact', 'program', 'nextOfKinName', 'nextOfKinContact'];
    const isValid = requiredFields.every(field => formData[field]);
    
    if (isValid) {
      alert('Registration submitted successfully! We will contact you soon with further details.');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        contact: '',
        program: '',
        nextOfKinName: '',
        nextOfKinContact: ''
      });
    } else {
      alert('Please fill in all required fields.');
    }
  };

  return (
    <div className="pt-32 pb-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-center mb-6">Student <span className="text-yellow-500">Registration</span></h1>
        <p className="text-xl text-gray-600 text-center mb-12">
          Start your journey to becoming a beauty professional. Complete the form below to register for your chosen program.
        </p>

        <div className="bg-white rounded-lg shadow-xl p-8 md:p-12">
          <div className="space-y-8">
            {/* Personal Information */}
            <div>
              <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-b-2 border-yellow-500 pb-2">Personal Information</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">First Name *</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none"
                    placeholder="Enter your first name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Last Name *</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none"
                    placeholder="Enter your last name"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Contact Number *</label>
                  <input
                    type="tel"
                    value={formData.contact}
                    onChange={(e) => setFormData({...formData, contact: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none"
                    placeholder="+266 5555 1234"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-semibold mb-2 text-gray-700">Physical Address *</label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  rows="3"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none"
                  placeholder="Enter your complete address"
                ></textarea>
              </div>
            </div>

            {/* Program Selection */}
            <div>
              <h2 className="text-2xl font-semibold mb-6 text-gray-800 border-b-2 border-yellow-500 pb-2">Program Selection</h2>
              <div>
                <label className="block text-sm font-semibold mb-2 text-gray-700">Choose Your Program *</label>
                <select
                  value={formData.program}
                  onChange={(e) => setFormData({...formData, program: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none bg-white"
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
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Next of Kin Name *</label>
                  <input
                    type="text"
                    value={formData.nextOfKinName}
                    onChange={(e) => setFormData({...formData, nextOfKinName: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">Next of Kin Contact *</label>
                  <input
                    type="tel"
                    value={formData.nextOfKinContact}
                    onChange={(e) => setFormData({...formData, nextOfKinContact: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-yellow-500 focus:outline-none"
                    placeholder="+266 5555 1234"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button 
                onClick={handleSubmit}
                className="w-full bg-yellow-500 text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition transform hover:scale-105 shadow-lg"
              >
                Submit Registration
              </button>
              <p className="text-center text-sm text-gray-500 mt-4">
                * All fields are required
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-black text-white rounded-lg p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Need Help?</h3>
          <p className="text-gray-300 mb-4">Have questions about our programs or the registration process?</p>
          <p className="text-yellow-500 font-semibold">Call us at +266 5555 1234 or email info@goldenhandsacademy.com</p>
        </div>
      </div>
    </div>
  );
};

export default Register