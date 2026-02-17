
import React from 'react';
import { Music } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/80 backdrop-blur-md border-b border-[#C5A059]/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Music className="text-[#C5A059] w-6 h-6" />
          <span className="font-serif text-xl font-bold tracking-tighter text-[#F5F5F1]">
            LUKE WAHL
          </span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-medium text-[#F5F5F1]/60">
          <a href="#about" className="hover:text-[#C5A059] transition-colors">About</a>
          <a href="#discography" className="hover:text-[#C5A059] transition-colors">Discography</a>
          <a href="#podcast" className="hover:text-[#C5A059] transition-colors">Podcast</a>
          <a href="#contact" className="hover:text-[#C5A059] transition-colors">Contact</a>
        </nav>
        <button className="bg-[#C5A059] text-[#0A0A0A] px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-[#F5F5F1] transition-colors">
          Subscribe
        </button>
      </div>
    </header>
  );
};

export default Header;
