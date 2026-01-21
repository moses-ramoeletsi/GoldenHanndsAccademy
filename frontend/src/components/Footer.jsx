import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              <span className="text-yellow-500">Golden Hands</span> Academy
            </h3>
            <p className="text-gray-400">Where Beauty Meets Excellence</p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-yellow-500">About Us</a></li>
              <li><a href="#" className="hover:text-yellow-500">Services</a></li>
              <li><a href="#" className="hover:text-yellow-500">Courses</a></li>
              <li><a href="#" className="hover:text-yellow-500">Gallery</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Hair Styling</li>
              <li>Nail Services</li>
              <li>Makeup</li>
              <li>Facial Treatments</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>+266 68319200</li>
              <li>info@goldenhandsacademy.com</li>
              <li>Ntate Mokoma Building, Qacha's Nek</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-6 text-center text-gray-400">
          <p>&copy; 2026 Golden Hands Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};


export default Footer