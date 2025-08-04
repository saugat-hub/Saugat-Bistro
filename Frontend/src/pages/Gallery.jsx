import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // For now, using sample images. You can later fetch from backend
    const sampleImages = [
      {
        id: 1,
        src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500',
        alt: 'Restaurant Interior',
        category: 'Interior'
      },
      {
        id: 2,
        src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500',
        alt: 'Chef Cooking',
        category: 'Kitchen'
      },
      {
        id: 3,
        src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500',
        alt: 'Delicious Food',
        category: 'Food'
      },
      {
        id: 4,
        src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500',
        alt: 'Wine Selection',
        category: 'Drinks'
      },
      {
        id: 5,
        src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500',
        alt: 'Dining Experience',
        category: 'Dining'
      },
      {
        id: 6,
        src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=500',
        alt: 'Pizza',
        category: 'Food'
      }
    ];
    
    setImages(sampleImages);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Gallery</h1>
          <p className="text-xl text-gray-600">Experience the ambiance and culinary excellence of Saugat Bistro</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image) => (
            <div key={image.id} className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-end">
                <div className="p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-lg font-semibold">{image.alt}</h3>
                  <p className="text-sm text-gray-200">{image.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Want to see more? Visit us in person!</p>
          <button className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors">
            Book a Table
          </button>
        </div>
      </div>
    </div>
  );
};

export default Gallery; 