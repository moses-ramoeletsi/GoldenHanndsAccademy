import React, { useState, useEffect } from 'react';
import { Loader2, Image as ImageIcon, X } from 'lucide-react';

// Match the API URL from your admin store
const API_BASE_URL = import.meta.env.PROD
  ? "https://golden-hands-admin-server.vercel.app"
  : "http://localhost:5000";

const Gallery = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null); // For the lightbox modal

  // Fetch gallery items from the backend
  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/gallery`);
        const data = await res.json();
        if (data.success) {
          setGalleryItems(data.data);
        }
      } catch (error) {
        console.error("Error fetching gallery:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchGallery();
  }, []);

  // Filter items based on selected category
  const filteredGallery = filterCategory === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category.toLowerCase() === filterCategory.toLowerCase());

  const categories = [
    { id: 'All', label: 'All Work' },
    { id: 'hair', label: 'Hair Styling' },
    { id: 'nails', label: 'Nails' }
  ];

  // Loading State
  if (isLoading) {
    return (
      <div className="pt-32 pb-20 bg-gray-50 flex justify-center items-center min-h-screen">
        <Loader2 className="animate-spin text-yellow-500" size={48} />
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-bold text-center mb-6">
          Our <span className="text-yellow-500">Gallery</span>
        </h1>
        <p className="text-xl text-gray-600 text-center mb-12">
          Explore our stunning work and see the transformations we create every day.
        </p>
        
        {/* Category Filter Buttons */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`px-6 py-2 rounded-full font-semibold transition shadow-sm ${
                filterCategory === cat.id 
                  ? 'bg-yellow-500 text-white shadow-yellow-200' 
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {filteredGallery.length === 0 ? (
          <div className="text-center py-20">
            <ImageIcon size={64} className="mx-auto text-gray-300 mb-4" />
            <p className="text-xl text-gray-500">No images found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <div 
                key={item._id} 
                className="group relative aspect-square bg-gray-200 rounded-xl overflow-hidden shadow-lg cursor-pointer hover:shadow-2xl transition-all duration-300"
                onClick={() => setSelectedImage(item)}
              >
                <img 
                  src={`${API_BASE_URL}${item.image}`} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/600x600?text=Image+Not+Found'; }}
                />
                
                {/* Hover Overlay with Title and Category */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-yellow-400 text-sm font-semibold uppercase tracking-wider mb-1">
                    {item.category === 'hair' ? 'Hair Styling' : 'Nails'}
                  </span>
                  <h3 className="text-white text-xl font-bold">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal (Opens when an image is clicked) */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close Button */}
          <button 
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white hover:text-yellow-500 transition z-10"
          >
            <X size={32} />
          </button>
          
          {/* Image and Details */}
          <div className="max-w-4xl w-full relative" onClick={(e) => e.stopPropagation()}>
            <img 
              src={`${API_BASE_URL}${selectedImage.image}`} 
              alt={selectedImage.title} 
              className="w-full max-h-[80vh] object-contain rounded-lg shadow-2xl mx-auto"
            />
            <div className="text-center mt-6">
              <span className="text-yellow-400 text-sm font-semibold uppercase tracking-wider">
                {selectedImage.category === 'hair' ? 'Hair Styling' : 'Nails'}
              </span>
              <h3 className="text-white text-2xl font-bold mt-1">{selectedImage.title}</h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;