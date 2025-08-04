import React from 'react';
import { NavLink } from 'react-router-dom';
import { IoMdAddCircleOutline } from 'react-icons/io';
import { MdFormatListBulletedAdd, MdTableRestaurant, MdMessage, MdCategory } from 'react-icons/md';
import { IoLogOut } from 'react-icons/io5';

const Sidebar = ({ setToken }) => {
  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken('');
  };

  return (
    <div className="fixed top-0 left-0 h-full w-64 bg-gradient-to-b from-indigo-800 to-indigo-900 text-white shadow-lg">
      <div className="p-6 border-b border-indigo-700">
        <div className="flex items-center space-x-2">
          <h2 className="text-2xl font-bold">Saugat Bistro</h2>
        </div>
        <p className="text-indigo-200 text-sm mt-1">Admin Dashboard</p>
      </div>
      
      <div className="p-4 space-y-2">
        <NavLink
          to="/add"
          className={({ isActive }) =>
            `flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
              isActive
                ? 'bg-indigo-700 text-white'
                : 'text-indigo-100 hover:bg-indigo-700/50'
            }`
          }
        >
          <IoMdAddCircleOutline className="text-xl" />
          <span>Add Menu Item</span>
        </NavLink>

        <NavLink
          to="/list"
          className={({ isActive }) =>
            `flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
              isActive
                ? 'bg-indigo-700 text-white'
                : 'text-indigo-100 hover:bg-indigo-700/50'
            }`
          }
        >
          <MdFormatListBulletedAdd className="text-xl" />
          <span>Menu List</span>
        </NavLink>

        <NavLink
          to="/table"
          className={({ isActive }) =>
            `flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
              isActive
                ? 'bg-indigo-700 text-white'
                : 'text-indigo-100 hover:bg-indigo-700/50'
            }`
          }
        >
          <MdTableRestaurant className="text-xl" />
          <span>Tables & Reservations</span>
        </NavLink>

        <NavLink
          to="/categories"
          className={({ isActive }) =>
            `flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
              isActive
                ? 'bg-indigo-700 text-white'
                : 'text-indigo-100 hover:bg-indigo-700/50'
            }`
          }
        >
          <MdCategory className="text-xl" />
          <span>Manage Categories</span>
        </NavLink>

        <NavLink
          to="/contacts"
          className={({ isActive }) =>
            `flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${
              isActive
                ? 'bg-indigo-700 text-white'
                : 'text-indigo-100 hover:bg-indigo-700/50'
            }`
          }
        >
          <MdMessage className="text-xl" />
          <span>Contact Messages</span>
        </NavLink>

        <div className="pt-6 mt-6 border-t border-indigo-700">
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 w-full text-left text-red-300 hover:bg-red-500/20"
          >
            <IoLogOut className="text-xl" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
