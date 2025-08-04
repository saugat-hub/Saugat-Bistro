// Shared categories configuration for both frontend and admin
export const MENU_CATEGORIES = [
  { id: 'appetizers', name: 'Appetizers & Snacks', displayName: 'Appetizers & Snacks', description: 'Traditional Nepali starters and snacks' },
  { id: 'main_course', name: 'Main Course', displayName: 'Main Course', description: 'Traditional Nepali main dishes' },
  { id: 'noodles_soups', name: 'Noodles & Soups', displayName: 'Noodles & Soups', description: 'Nepali noodles and soup dishes' },
  { id: 'newari', name: 'Newari Cuisine', displayName: 'Newari Cuisine', description: 'Authentic Newari traditional dishes' },
  { id: 'beverages', name: 'Beverages', displayName: 'Beverages', description: 'Traditional Nepali beverages and drinks' },
  { id: 'desserts', name: 'Desserts', displayName: 'Desserts', description: 'Sweet Nepali treats and desserts' },
  { id: 'breads', name: 'Breads & Rotis', displayName: 'Breads & Rotis', description: 'Fresh Nepali breads and flatbreads' },
  { id: 'street_food', name: 'Street Food', displayName: 'Street Food', description: 'Popular Nepali street food items' }
];

// Get category by ID
export const getCategoryById = (id) => {
  return MENU_CATEGORIES.find(cat => cat.id === id);
};

// Get category by name
export const getCategoryByName = (name) => {
  return MENU_CATEGORIES.find(cat => cat.name === name);
};

// Get all category names for dropdown
export const getCategoryNames = () => {
  return MENU_CATEGORIES.map(cat => cat.name);
};

// Get all category IDs for validation
export const getCategoryIds = () => {
  return MENU_CATEGORIES.map(cat => cat.id);
}; 