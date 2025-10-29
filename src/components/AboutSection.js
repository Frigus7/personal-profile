// src/components/AboutSection.js

import React from 'react';
import aboutImage from '../assets/images/profile-hero.png'; 

function AboutSection() {
  return (
    // PASTIKAN ADA id="about"
    <section id="about" className="py-24 px-6 lg:px-24 bg-white border-t border-gray-200"> 
      <div className="max-w-6xl mx-auto">
        
        {/* Layout Utama: Gambar Kiri, Teks Kanan (Responsif) */}
        <div className="flex flex-col md:flex-row gap-12 items-center">
          
          {/* Kolom Kiri: Gambar About Me */}
          <div className="md:w-1/3 order-2 md:order-1"> {/* order-2 agar gambar di mobile di bawah teks */}
            <img
              src={aboutImage}
              alt="About Me"
              className="w-full h-auto object-cover rounded-xl shadow-lg"
            />
          </div>

          {/* Kolom Kanan: Teks & Deskripsi */}
          <div className="md:w-2/3 order-1 md:order-2">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">About Me</h2>
            
            {/* Paragraf Utama */}
            <p className="text-gray-600 mb-6 text-lg">
              Hi! Julius, a passionate designer and frontend developer based in Jakarta. With a background in UI/UX, I focus on creating digital products that are not only stunning but also user-friendly.
            </p>

            {/* Tag/Skills di Bawah Paragraf */}
            <div className="flex flex-wrap gap-3 mb-8">
              {['🎨 UI/UX Design', '💻 Web Development', '💎 Branding', '🎥 Motion Graphics'].map((tag) => (
                <span key={tag} className="bg-purple-100 text-purple-700 text-sm font-medium px-4 py-1.5 rounded-full shadow-sm">
                  {tag}
                </span>
              ))}
            </div>

            {/* Tombol "Let's Connect" */}
            <button className="flex items-center bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition shadow-lg">
              {/* Ganti Zap Icon dengan simbol Unicode ✨ */}
              <span className="mr-2">✨</span> Let's Connect 
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;