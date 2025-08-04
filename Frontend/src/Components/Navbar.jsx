import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div>
      <nav className='flex justify-between p-[2rem] bg-black text-white'>
        <div>
          <h2 className='font-bold text-2xl'>SAUGAT BISTRO</h2>
        </div>
        <div>
          <ul className='flex justify-between gap-8'>
            <li>
              <Link to="/" className='font-bold text-lg cursor-pointer hover:text-amber-400'>
                Home
              </Link>
            </li>
            <li>
              <Link to="/menu" className='font-bold text-lg cursor-pointer hover:text-amber-400'>
                Menu
              </Link>
            </li>
            <li>
              <Link to="/gallery" className='font-bold text-lg cursor-pointer hover:text-amber-400'>
                Gallery
              </Link>
            </li>
            <li>
              <Link to="/reservation" className='font-bold text-lg cursor-pointer hover:text-amber-400'>
                Reservation
              </Link>
            </li>
            <li>
              <Link to="/contact" className='font-bold text-lg cursor-pointer hover:text-amber-400'>
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
