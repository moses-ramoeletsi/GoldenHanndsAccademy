import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';


const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const pages = ['Home', 'About', 'Services', 'Courses', 'Gallery', 'Contact', 'TrackBookings'];
  
  return (
    <nav className="bg-black text-white fixed w-full z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold">
              <span className="text-yellow-500">Golden Hands</span> Academy
            </h1>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {pages.map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`hover:text-yellow-500 transition ${
                  currentPage === page ? 'text-yellow-500' : ''
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage('Register')}
              className="bg-yellow-500 text-black px-6 py-2 rounded-full font-semibold hover:bg-yellow-400 transition"
            >
              Register
            </button>
          </div>
          
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {isOpen && (
        <div className="md:hidden bg-gray-900">
          {pages.map(page => (
            <button
              key={page}
              onClick={() => {
                setCurrentPage(page);
                setIsOpen(false);
              }}
              className={`block w-full text-left px-4 py-3 hover:bg-gray-800 ${
                currentPage === page ? 'text-yellow-500' : ''
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => {
              setCurrentPage('Register');
              setIsOpen(false);
            }}
            className="block w-full text-left px-4 py-3 bg-yellow-500 text-black font-semibold hover:bg-yellow-400"
          >
            Register
          </button>
        </div>
      )}
    </nav>
  );
};


export default Navbar;