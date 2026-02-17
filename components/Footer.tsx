
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="px-6 md:px-12 lg:px-24 py-12 border-t border-[#F5F5F1]/5 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="text-[10px] uppercase tracking-widest text-[#F5F5F1]/20 font-bold">
        &copy; {currentYear} Luke Wahl. All Rights Reserved.
      </div>
      <div className="flex gap-12 text-[10px] uppercase tracking-widest text-[#F5F5F1]/40 font-bold">
        <a href="#" className="hover:text-[#C5A059] transition-colors">Facebook</a>
        <a href="#" className="hover:text-[#C5A059] transition-colors">Twitter</a>
        <a href="#" className="hover:text-[#C5A059] transition-colors">Dribbble</a>
        <a href="#" className="hover:text-[#C5A059] transition-colors">Instagram</a>
      </div>
      <div className="text-[10px] uppercase tracking-widest text-[#F5F5F1]/20 font-bold flex items-center gap-2">
        Crafted with <span className="gold-text">Clarity</span>
      </div>
    </footer>
  );
};

export default Footer;
