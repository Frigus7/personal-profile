// src/App.js

import React from 'react';
import Navbar from './components/Navbar'; 
import ProfileCard from './components/ProfileCard'; // Hero Section
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import PortfolioSection from './components/PortfolioSection'; // 💡 Tambahkan import ini
import Footer from './components/Footer'; // Contact Section

function App() {
  return (
    // Menggunakan class dari konfigurasi Tailwind CSS (font-sans default, bg-[#FAFBFC] atau bg-bg-light)
    <div className="font-sans bg-[#FAFBFC] min-h-screen">
      
      <Navbar /> 
      
      <main>
        <ProfileCard /> 
        <AboutSection />
        <SkillsSection />

        {/* 💡 Tambahkan PortfolioSection di sini */}
        <PortfolioSection /> 

      </main>
      
      <Footer /> 
    </div>
  );
}

export default App;
