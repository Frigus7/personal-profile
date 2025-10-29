// src/components/Footer.js

import React from 'react';
// HAPUS: import { Mail, Phone, GitHub, Instagram, Linkedin } from 'lucide-react';

function Footer() {
  return (
    <footer id="contact" className="bg-purple-100 py-24 px-6 lg:px-24"> 
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 justify-between">
          
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Me</h2>
            <p className="text-gray-700 mb-8 max-w-lg">
              Interested working together? Let's talk about your project and make something amazing!
            </p>
            
            {/* Contact Info - MENGGUNAKAN SIMBOL UNICODE */}
            <div className="space-y-3 text-lg text-gray-700">
              <p className="flex items-center"><span className="mr-3 text-purple-600 text-xl">📧</span> hello@email.com</p>
              <p className="flex items-center"><span className="mr-3 text-purple-600 text-xl">📞</span> +62 812 3456 7890</p>
            </div>
            
            {/* Social Icons Footer - MENGGUNAKAN SIMBOL UNICODE */}
            <div className="flex space-x-4 text-purple-600 mt-6 text-2xl">
              <a href="#" className="hover:text-purple-800 transition cursor-pointer">📸</a>
              <a href="#" className="hover:text-purple-800 transition cursor-pointer">💻</a>
              <a href="#" className="hover:text-purple-800 transition cursor-pointer">🔗</a>
            </div>
          </div>

          {/* ... Kolom Kanan: Form (Kode lain tetap sama) ... */}

          <div className="md:w-1/2">
            <form className="space-y-4">
              <input type="text" placeholder="Name" className="w-full p-4 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              <input type="email" placeholder="Email" className="w-full p-4 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500" />
              <textarea placeholder="Message" rows="5" className="w-full p-4 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"></textarea>
              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-4 rounded-lg font-semibold hover:opacity-90 transition shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
        
        <div className="text-center text-gray-600 text-sm mt-20">
            © 2024 Rama Putra. Crafted with ❤️ in Jakarta.
        </div>
      </div>
    </footer>
  );
}

export default Footer;