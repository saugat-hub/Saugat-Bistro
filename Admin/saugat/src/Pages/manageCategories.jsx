import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { MENU_CATEGORIES } from '../utils/categories.js';

const backendUrl = 'http://localhost:5005';

const ManageCategories = ({ token }) => {
  const [categories, setCategories] = useState(MENU_CATEGORIES);

  const [newCategory, setNewCategory] = useState({
    id: '',
    name: '',
    description: ''
  });

  const [editingCategory, setEditingCategory] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAddCategory = () => {
    if (!newCategory.id || !newCategory.name) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Check if category ID already exists
    if (categories.find(cat => cat.id === newCategory.id)) {
      toast.error('Category ID already exists');
      return;
    }

    setCategories([...categories, newCategory]);
    setNewCategory({ id: '', name: '', description: '' });
    toast.success('Category added successfully!');
  };

  const handleEditCategory = (category) => {
    setEditingCategory(category);
  };

  const handleUpdateCategory = () => {
    if (!editingCategory.name) {
      toast.error('Please fill in the category name');
      return;
    }

    setCategories(categories.map(cat => 
      cat.id === editingCategory.id ? editingCategory : cat
    ));
    setEditingCategory(null);
    toast.success('Category updated successfully!');
  };

  const handleDeleteCategory = (categoryId) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      setCategories(categories.filter(cat => cat.id !== categoryId));
      toast.success('Category deleted successfully!');
    }
  };

  const handleCancelEdit = () => {
    setEditingCategory(null);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto bg-white rounded-xl shadow-md mt-20">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Manage Menu Categories</h2>
      
      {/* Add New Category */}
      <div className="mb-8 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Add New Category</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Category ID (e.g., seafood)"
            value={newCategory.id}
            onChange={(e) => setNewCategory({...newCategory, id: e.target.value})}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="text"
            placeholder="Category Name (e.g., Seafood)"
            value={newCategory.name}
            onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="text"
            placeholder="Description (optional)"
            value={newCategory.description}
            onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <button
          onClick={handleAddCategory}
          className="mt-4 px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          Add Category
        </button>
      </div>

      {/* Categories List */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Current Categories</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => (
            <div key={category.id} className="border border-gray-200 rounded-lg p-4">
              {editingCategory?.id === category.id ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={editingCategory.name}
                    onChange={(e) => setEditingCategory({...editingCategory, name: e.target.value})}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                  <input
                    type="text"
                    value={editingCategory.description}
                    onChange={(e) => setEditingCategory({...editingCategory, description: e.target.value})}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                    placeholder="Description"
                  />
                  <div className="flex space-x-2">
                    <button
                      onClick={handleUpdateCategory}
                      className="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700"
                    >
                      Save
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="px-2 py-1 bg-gray-600 text-white text-xs rounded hover:bg-gray-700"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-800">{category.name}</h4>
                    <div className="flex space-x-1">
                      <button
                        onClick={() => handleEditCategory(category)}
                        className="px-2 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(category.id)}
                        className="px-2 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{category.description}</p>
                  <p className="text-xs text-gray-500 mt-1">ID: {category.id}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Category Usage Info */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h3 className="text-lg font-semibold mb-2 text-blue-800">Category Usage</h3>
        <p className="text-sm text-blue-700">
          Categories are used to organize menu items. When adding menu items, you can select from these categories.
          Deleting a category will not affect existing menu items, but new items cannot be assigned to deleted categories.
        </p>
      </div>
    </div>
  );
};

export default ManageCategories; 