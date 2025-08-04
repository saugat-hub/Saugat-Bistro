import React, { useEffect, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './Components/Login';
import Sidebar from './Components/Sidebar';
import AddMenu from './Pages/addMenu';
import ListMenu from './Pages/listMenu';
import AdminTable from './Pages/adminTable';
import ContactMessages from './Pages/ContactMessages';
import ManageCategories from './Pages/manageCategories';
import { ToastContainer } from 'react-toastify';

const App = () => {
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  useEffect(() => {
    localStorage.setItem('token', token);
  }, [token]);

  return (
    <div className="min-h-screen bg-gray-100">
      <ToastContainer position="top-right" autoClose={3000} />
      
      {token === '' ? (
        <Login setToken={setToken} />
      ) : (
        <div className="flex">
          <Sidebar setToken={setToken} />
          
          <div className="flex-1 ml-64"> {/* Adjust margin to match sidebar width */}
            <Routes>
              <Route path="/" element={<Navigate to="/list" replace />} />
              <Route path="/add" element={<AddMenu token={token} />} />
              <Route path="/list" element={<ListMenu token={token} />} />
              <Route path="/categories" element={<ManageCategories token={token} />} />
              <Route path="/table" element={<AdminTable token={token} />} />
              <Route path="/contacts" element={<ContactMessages token={token} />} />
              <Route path="*" element={<Navigate to="/list" replace />} />
            </Routes>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
