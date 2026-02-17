
import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Youtube, Linkedin, Mail } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <SectionWrapper id="contact" className="border-t border-[#F5F5F1]/5 pt-32 pb-48">
      <div className="text-center space-y-12">
        <h2 className="text-5xl md:text-7xl font-bold">Let’s Create <br /> Something <span className="gold-text italic">Beautiful.</span></h2>
        <p className="text-[#F5F5F1]/50 text-xl max-w-2xl mx-auto leading-relaxed font-light">
          Whether you’re looking to collaborate on a score, master the piano, or discuss the future of E-commerce, my door is always open.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 pt-10">
          <button className="w-full md:w-auto flex items-center justify-center gap-4 bg-[#FF0000] text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform">
            <Youtube size={20} /> Subscribe on YouTube
          </button>
          <button className="w-full md:w-auto flex items-center justify-center gap-4 bg-[#0077B5] text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform">
            <Linkedin size={20} /> Connect on LinkedIn
          </button>
          <a href="mailto:info@example.com" className="w-full md:w-auto flex items-center justify-center gap-4 border border-[#F5F5F1]/10 text-[#F5F5F1] px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:border-[#C5A059] transition-colors">
            <Mail size={20} /> Just drop me a line
          </a>
        </div>

        <div className="pt-24 flex flex-col items-center">
            <p className="text-[#F5F5F1]/30 uppercase tracking-[0.5em] text-[10px] mb-4">Official Contact</p>
            <a href="mailto:info@example.com" className="text-3xl md:text-5xl font-serif gold-text hover:text-[#F5F5F1] transition-colors underline decoration-[#C5A059]/30 underline-offset-8">
              info@example.com
            </a>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default CTA;
