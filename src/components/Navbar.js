// src/components/Navbar.js

import React from 'react';
import CustomLogo from '../logo.svg'; 

function Navbar() {
  const navItems = ['About', 'Skills', 'Portfolio', 'Contact'];

  return (
    <header className="sticky top-0 z-50 bg-[#FAFBFC] bg-opacity-95 backdrop-blur-sm shadow-md">
      <nav className="flex items-center justify-between max-w-7xl mx-auto py-4 px-6 lg:px-24">
        
        {/* Logo - DIBUNGKUS DENGAN TAG <a> KE HALAMAN ATAS */}
        <a href="#" className="cursor-pointer">
          <div className="flex items-center">
            {/* Pastikan logo.svg Anda diimpor dengan benar */}
            <img src={CustomLogo} alt="Logo Perusahaan" className="h-8 w-auto mr-2" />
            <span className="text-2xl font-bold text-gray-900">MyProfile</span>
          </div>
        </a>

        {/* Menu Navigasi (Tetap sama) */}
        <div className="hidden md:flex items-center space-x-8 text-lg font-medium text-gray-700">
          {navItems.map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="hover:text-purple-600 transition duration-300"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Tombol Aksi "Hire Me" (Tetap sama) */}
        <button 
          className="flex items-center bg-gradient-to-r from-purple-500 to-pink-500 text-white px-5 py-2 rounded-lg font-semibold shadow-lg hover:shadow-xl transition transform hover:scale-105"
        >
          <span className="mr-2 text-xl">💼</span> 
          Hire Me
        </button>
      </nav>
    </header>
  );
}

export default Navbar;