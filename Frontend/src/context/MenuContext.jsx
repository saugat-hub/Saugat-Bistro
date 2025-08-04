import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

// Create context
export const MenuContext = createContext();

// Create provider component
const MenuContextProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = 'http://localhost:5005';

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`${API_URL}/api/product/list`);
      if (response.data.success) {
        setProducts(response.data.products);
      } else {
        setError('Failed to fetch products');
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Could not load menu items. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);
  
  const refreshProducts = () => {
    fetchProducts();
  };
  
  return (
    <MenuContext.Provider value={{ products, loading, error, refreshProducts }}>
      {children}
    </MenuContext.Provider>
  );
};

export default MenuContextProvider;
