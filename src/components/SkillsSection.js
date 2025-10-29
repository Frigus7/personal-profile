// src/components/SkillsSection.js

import React from 'react';

const skillsData = [
    { title: 'UI/UX Design', desc: 'Figma, Adobe XD, Sketch', color: 'purple' },
    { title: 'Frontend Dev', desc: 'React, Vue, Tailwind', color: 'blue' },
    { title: 'Branding', desc: 'Logo, Copywriting, Print', color: 'yellow' },
    { title: 'Motion Graphic', desc: 'After Effects, Lottie', color: 'pink' },
];

function SkillsSection() {
  return (
    // PASTIKAN ADA id="skills"
    <section id="skills" className="py-24 px-6 lg:px-24 bg-[#FAFBFC]">
    <h2 id="portfolio" className="text-3xl font-bold text-gray-900 mt-24 mb-12"></h2>
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-12">My Skills</h2>
        
        {/* Grid untuk Skill Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skillsData.map((skill) => (
            <div 
              key={skill.title} 
              // Card Styling dengan warna latar belakang yang berbeda
              className={`p-6 rounded-xl shadow-lg transition duration-300 transform hover:scale-105 
                ${skill.color === 'purple' ? 'bg-purple-100/70 border-purple-300' : 
                 skill.color === 'blue' ? 'bg-blue-100/70 border-blue-300' : 
                 skill.color === 'yellow' ? 'bg-yellow-100/70 border-yellow-300' : 
                 'bg-pink-100/70 border-pink-300'} border-2`}
            >
              <p className="text-lg font-bold text-gray-800 mb-2">{skill.title}</p>
              <p className="text-sm text-gray-600">{skill.desc}</p>
            </div>
          ))}
        </div>
        
        

      </div>
    </section>
  );
}

export default SkillsSection;