import React, { useContext, useState, useEffect } from 'react';
import { MenuContext } from '../context/MenuContext';
import LoadingSpinner from '../Components/LoadingSpinner';
import ErrorMessage from '../Components/ErrorMessage';
import { MENU_CATEGORIES, getCategoryById } from '../utils/categories.js';
import { product as assetsProducts, categoryItem as assetsCategories } from '../assets/assests.js';

const MenuPage = () => {
  const { products, loading, error } = useContext(MenuContext);
  const [category, setCategory] = useState("All");
  const [categories, setCategories] = useState([{ category_title: "All" }]);
  const [displayProducts, setDisplayProducts] = useState([]);

  // Use predefined categories and add any additional ones from products
  useEffect(() => {
    if (products && products.length > 0) {
      const productCategories = [...new Set(products.map(item => item.category))];
      const predefinedCategories = MENU_CATEGORIES.map(cat => ({ 
        category_title: cat.displayName,
        category_id: cat.id 
      }));
      
      // Add any categories from products that aren't in predefined list
      const additionalCategories = productCategories
        .filter(catId => !MENU_CATEGORIES.find(predef => predef.id === catId))
        .map(catId => ({ 
          category_title: catId.charAt(0).toUpperCase() + catId.slice(1),
          category_id: catId 
        }));

      const categoryList = [
        { category_title: "All" },
        ...predefinedCategories,
        ...additionalCategories
      ];
      setCategories(categoryList);
    }
  }, [products]);

  // Combine database products with asset images
  useEffect(() => {
    if (products && products.length > 0) {
      const combinedProducts = products.map((product, index) => {
        // Use asset images for products that don't have images
        const assetImage = assetsProducts[index % assetsProducts.length]?.image;
        return {
          ...product,
          image: product.image || assetImage,
          // Use asset image as fallback
          assetImage: assetImage
        };
      });
      setDisplayProducts(combinedProducts);
    }
  }, [products]);

  // Filtered menu items by selected category
  const filteredItems =
    category === "All"
      ? displayProducts
      : displayProducts.filter((item) => {
          const selectedCat = categories.find(cat => cat.category_title === category);
          return selectedCat && item.category === selectedCat.category_id;
        });

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900">Our Menu</h1>
            <p className="text-xl text-gray-600 mt-4">Discover our delicious offerings</p>
          </div>
          <div className="h-64 flex items-center justify-center">
            <LoadingSpinner size="large" color="yellow" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900">Our Menu</h1>
            <p className="text-xl text-gray-600 mt-4">Discover our delicious offerings</p>
          </div>
          <ErrorMessage message="Could not load menu items. Please try again later." />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Nepali Menu</h1>
          <p className="text-xl text-gray-600">Discover our authentic Nepali cuisine crafted with passion and fresh ingredients</p>
        </div>

        {/* Category Filter */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Explore Our Categories</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((item, index) => (
              <button
                key={index}
                className={`px-6 py-3 rounded-full transition-all duration-200 font-semibold ${
                  category === item.category_title
                    ? 'bg-yellow-400 text-black shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                }`}
                onClick={() => setCategory(item.category_title)}
              >
                {item.category_title}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.length > 0 ? (
            filteredItems.map((product, index) => (
              <div key={product.id || index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-48 overflow-hidden">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.onerror = null;
                        // Fallback to asset image if product image fails
                        if (product.assetImage) {
                          e.target.src = product.assetImage;
                        } else {
                          e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Available';
                        }
                      }}
                    />
                  ) : product.assetImage ? (
                    <img
                      src={product.assetImage}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-200">
                      <span className="text-gray-500">No image available</span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
                    <span className="text-yellow-600 font-bold text-lg">NPR {parseFloat(product.price || 0).toFixed(0)}</span>
                  </div>
                  <p className="text-gray-600 mb-4 line-clamp-3">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="inline-block bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-medium">
                      {getCategoryById(product.category)?.displayName || product.category}
                    </span>
                    <button className="bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold hover:bg-yellow-500 transition-colors">
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">No items found in this category.</p>
            </div>
          )}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to Experience Our Nepali Food?</h2>
          <p className="text-gray-600 mb-6">Book a table and enjoy our authentic Nepali menu in a cozy atmosphere</p>
          <button className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-colors">
            Book a Table
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;

