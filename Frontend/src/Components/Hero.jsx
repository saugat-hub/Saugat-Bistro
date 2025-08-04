import React from 'react';
import { Link } from 'react-router-dom';
import bgImage from '../assets/hero2.jpg';

const Hero = () => {
  return (
    <div
      className="relative h-[100vh] w-full bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Transparent dark overlay */}
      {/* <div className="absolute inset-0 bg-black bg-opacity-50 z-10"></div> */}

      {/* Centered text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-20 text-center px-4">
        <h2 className="text-xl md:text-2xl font-light mb-2">Where Luxury Meets Dinner</h2>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Saugat Bistro</h1>
        <Link to="/reservation">
          <button className="bg-white text-black px-6 py-2 rounded-lg hover:bg-yellow-400 transition">
            Book a table
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Hero;
