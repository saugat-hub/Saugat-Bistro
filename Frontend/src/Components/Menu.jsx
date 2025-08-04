import React, { useContext, useState, useEffect } from 'react';
import { MenuContext } from '../context/MenuContext';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';
import { MENU_CATEGORIES, getCategoryById } from '../utils/categories.js';
import { product as assetsProducts } from '../assets/assests.js';

const Menu = () => {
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
      <div className="p-6 text-center">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold">Discover Our Menu</h1>
        </div>
        <div className="h-64 flex items-center">
          <LoadingSpinner size="large" color="yellow" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold">Discover Our Menu</h1>
        </div>
        <ErrorMessage message="Could not load menu items. Please try again later." />
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Section header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold">Discover Our Menu</h1>
      </div>

      {/* Category selection */}
      <div className="mb-8">
        <h2 className="text-2xl mb-4">Explore Our Categories</h2>
        <ul className="flex flex-wrap gap-4">
          {categories.map((item, index) => (
            <li key={index}>
              <button
                className={`px-4 py-2 rounded-full transition ${
                  category === item.category_title
                    ? 'bg-yellow-400 text-white'
                    : 'bg-gray-200 text-black'
                }`}
                onClick={() =>
                  setCategory((prev) =>
                    prev === item.category_title ? 'All' : item.category_title
                  )
                }
              >
                {item.category_title}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Menu display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredItems.length > 0 ? (
          filteredItems.map((product) => (
            <div key={product.id} className="border rounded-lg p-4 shadow-md bg-white">
                             <div className="h-48 mb-4 overflow-hidden rounded-md bg-gray-100">
                 {product.image ? (
                   <img
                     src={product.image}
                     alt={product.name}
                     className="w-full h-full object-cover"
                     onError={(e) => {
                       e.target.onerror = null;
                       // Fallback to asset image if product image fails
                       if (product.assetImage) {
                         e.target.src = product.assetImage;
                       } else {
                         e.target.src = 'https://via.placeholder.com/300x200?text=Image+Not+Available';
                       }
                     }}
                   />
                 ) : product.assetImage ? (
                   <img
                     src={product.assetImage}
                     alt={product.name}
                     className="w-full h-full object-cover"
                   />
                 ) : (
                   <div className="w-full h-full flex items-center justify-center bg-gray-200">
                     <span className="text-gray-500">No image available</span>
                   </div>
                 )}
               </div>
              <h3 className="text-xl font-semibold">{product.name}</h3>
              <p className="text-gray-600 line-clamp-2">{product.description}</p>
              <p className="text-yellow-600 font-bold mt-2">NPR {parseFloat(product.price || 0).toFixed(0)}</p>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No items found in this category.
          </p>
        )}
      </div>
    </div>
  );
};

export default Menu;
