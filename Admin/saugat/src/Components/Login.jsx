import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const backendUrl = 'http://localhost:5005'; 

const Login = ({ setToken }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${backendUrl}/api/user/admin`, {
        email,
        password,
      });

      if (response.data.success) {
        console.log(response);
        setToken(response.data.token);
        toast.success('Login successful!');
      } else {
        toast.error(response.data.message || 'Invalid credentials');
      }
    } catch (error) {
      console.error(error);
      toast.error('Login failed. Please try again.');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500">
      <div className="relative box px-10 py-8 w-full max-w-md rounded-xl bg-white/10 backdrop-blur-md">
        <h1 className="text-3xl font-bold text-center text-white mb-8 drop-shadow">Admin Login</h1>
        <form onSubmit={onSubmitHandler}>
          <div className="mb-5">
            <p className="text-sm font-semibold text-white mb-1">Email Address</p>
            <input
              type="email"
              value={email}
              placeholder="Enter Email"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white bg-opacity-80 border border-gray-300 rounded px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder-gray-500"
              required
            />
          </div>
          <div className="mb-6">
            <p className="text-sm font-semibold text-white mb-1">Password</p>
            <input
              type="password"
              value={password}
              placeholder="Enter Password"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white bg-opacity-80 border border-gray-300 rounded px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 placeholder-gray-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition duration-300 hover:scale-[1.02]"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
