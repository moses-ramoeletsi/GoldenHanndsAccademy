import React from 'react'

// Gallery Page
const Gallery = () => {
  const categories = ['Hair Styling', 'Nails', 'Makeup', 'Training'];
  
  return (
    <div className="pt-32 pb-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-center mb-6">Our <span className="text-yellow-500">Gallery</span></h1>
        <p className="text-xl text-gray-600 text-center mb-16">
          Explore our stunning work and see the transformations we create every day.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[...Array(12)].map((_, idx) => (
            <div key={idx} className="aspect-square bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg hover:scale-105 transition cursor-pointer shadow-lg">
              <div className="w-full h-full flex items-center justify-center text-white font-semibold">
                {categories[idx % categories.length]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery