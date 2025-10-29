// src/components/PortfolioSection.js

import React from 'react';
import dashboard from '../assets/images/dashboard.png';
import applanding from '../assets/images/applanding.png';
import motion from '../assets/images/motion.png';

// --- DATA PROYEK DENGAN GAMBAR LOKAL ---
const portfolioData = [
  {
    title: "Dashboard Web App",
    tag: "UI Design",
    skills: "UI/UX, Frontend",
    imageUrl: dashboard, 
  },
  {
    title: "Mobile App Landing",
    tag: "Mobile App",
    skills: "Design, Branding",
    imageUrl: applanding, 
  },
  {
    title: "Motion Graphic",
    tag: "Motion",
    skills: "Animation, Branding",
    imageUrl: motion, 
  },
];

// --- KOMPONEN KARTU PORTOFOLIO ---
const PortfolioCard = ({ title, tag, skills, imageUrl }) => {
  const tagColor =
    tag === 'UI Design'
      ? 'bg-purple-500'
      : tag === 'Mobile App'
      ? 'bg-pink-500'
      : 'bg-blue-500';

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 cursor-pointer 
                 hover:shadow-2xl transition duration-500 transform hover:-translate-y-1"
    >
      {/* Kontainer Gambar dan Tag */}
      <div className="relative overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-52 sm:h-56 md:h-64 object-cover transition-opacity duration-500 group-hover:opacity-80"
        />
        <div
          className={`absolute top-3 left-3 sm:top-4 sm:left-4 text-[10px] sm:text-xs font-semibold px-2 sm:px-3 py-1 rounded-full text-white ${tagColor}`}
        >
          {tag}
        </div>
      </div>

      {/* Detail Proyek */}
      <div className="p-4 sm:p-6 text-center sm:text-left">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1 sm:mb-2 group-hover:text-purple-600 transition">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-gray-500">{skills}</p>
      </div>
    </div>
  );
};

// --- KOMPONEN UTAMA PORTOFOLIO ---
function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto text-center">
        {/* Judul Bagian */}
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          Portfolio
        </h2>
        <p className="text-gray-600 mb-10 sm:mb-16 max-w-xl mx-auto text-sm sm:text-base">
          A selection of my recent works demonstrating versatility and attention to detail.
        </p>

        {/* Grid Portfolio Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10">
          {portfolioData.map((project, index) => (
            <PortfolioCard key={index} {...project} />
          ))}
        </div>

        {/* Tombol Call to Action */}
        <div className="mt-12 sm:mt-16">
          <button className="flex items-center justify-center mx-auto bg-pink-500 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold hover:bg-pink-600 transition shadow-lg shadow-pink-500/50 transform hover:scale-[1.02] text-sm sm:text-base">
            More on Dribbble
          </button>
        </div>
      </div>
    </section>
  );
}

export default PortfolioSection;
