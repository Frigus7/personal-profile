// src/components/ProfileCard.js

import React from 'react';
// Pastikan path gambar sesuai
import profileImage from '../assets/images/profile-hero.png'; 

function ProfileCard() {
  return (
    <section 
      id="hero" 
      className="flex flex-col md:flex-row items-center justify-between py-20 px-6 lg:px-24 min-h-[500px] text-center md:text-left 
                 bg-hero-gradient" // <-- CLASS BARU DARI CONFIG
    >
      
      {/* Kolom Kiri: Teks dan Tombol */}
      <div className="md:w-1/2 mb-10 md:mb-0">
        <p className="text-purple-600 font-medium mb-3 text-lg">Hello, I'm</p>
        
        {/* Mengubah ukuran font agar tetap besar di mobile, dan sangat besar di desktop */}
        <h1 className="text-4xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 leading-tight"> 
          Creative Designer <br className="hidden lg:block" /> & Frontend Developer
        </h1>
        
        {/* Penyesuaian lebar deskripsi agar rata tengah di mobile */}
        <p className="text-gray-600 mb-8 max-w-lg mx-auto md:mx-0 text-lg">
          Passionate in creating beautiful and functional user interface...
        </p>

        {/* Tombol Aksi: Rata tengah di mobile, flex-wrap jika tombol terlalu panjang */}
        <div className="flex justify-center md:justify-start space-x-4 mb-8 flex-wrap"> 
          {/* ... (tombol) ... */}
        </div>

        {/* Social Icons: Rata tengah di mobile */}
        <div className="flex justify-center md:justify-start space-x-4 text-purple-600 mt-4">
          {/* ... (ikon) ... */}
        </div>
      </div>

      {/* Kolom Kanan: Gambar Profil */}
      <div className="md:w-1/2 flex justify-center md:justify-end">
        {/* Penyesuaian ukuran gambar di mobile */}
        <img
          src={profileImage}
          alt="Profile"
          className="w-56 h-56 sm:w-64 sm:h-64 object-cover rounded-full border-4 border-pink-500 shadow-xl"
        />
      </div>
    </section>
  );
}

export default ProfileCard;
