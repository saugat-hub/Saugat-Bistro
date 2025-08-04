import React from 'react';
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { SiTiktok } from "react-icons/si";

const Footer = () => {
  return (
    <footer className="bg-[#1a1a1a] text-white py-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

        {/* Logo + About */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-2">Saugat Bistro</h2>
          <p className="text-sm text-gray-400">
            Serving authentic Nepali and fusion cuisine made with love in the heart of Kathmandu.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/menu" className="hover:text-yellow-300">Our Menu</a></li>
            <li><a href="/reservation" className="hover:text-yellow-300">Reservation</a></li>
            <li><a href="/gallery" className="hover:text-yellow-300">Gallery</a></li>
            <li><a href="/events" className="hover:text-yellow-300">Events</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
          <p className="text-sm">📍 Thamel, Kathmandu, Nepal</p>
          <p className="text-sm">📞 +977 9808555850</p>
          <p className="text-sm">✉️ contact@saugatbistro.com</p>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4 text-xl text-yellow-400">
            <a href="https://facebook.com/saugatbistro" target="_blank" rel="noopener noreferrer">
              <FaFacebook />
            </a>
            <a href="https://instagram.com/saugatbistro" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
            <a href="https://tiktok.com/@saugatbistro" target="_blank" rel="noopener noreferrer">
              <SiTiktok />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Saugat Bistro. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
