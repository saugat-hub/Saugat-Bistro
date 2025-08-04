// API URL for backend connection
export const API_URL = 'http://localhost:5005';

// Image URL for product images
export const getImageUrl = (imagePath) => {
  if (!imagePath) return null;
  
  // If it's already a full URL, return it
  if (imagePath.startsWith('http')) {
    return imagePath;
  }
  
  // Otherwise, construct the URL from the API_URL
  return `${API_URL}/uploads/${imagePath.split('/').pop()}`;
};