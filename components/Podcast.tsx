
import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Mic2, ExternalLink } from 'lucide-react';

const Podcast: React.FC = () => {
  return (
    <SectionWrapper id="podcast" className="bg-[#0D0D0D]">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="absolute -inset-4 border border-[#C5A059]/30 rounded-lg -z-10" />
          <div className="aspect-video relative overflow-hidden rounded-lg shadow-2xl">
            <img 
              src="https://picsum.photos/id/324/800/450" 
              alt="Podcast Recording" 
              className="w-full h-full object-cover grayscale contrast-125"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-[#0A0A0A]/40 hover:bg-transparent transition-colors">
              <div className="w-20 h-20 bg-[#F5F5F1] rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                <Play className="text-[#0A0A0A] fill-current ml-1" />
              </div>
            </div>
          </div>
        </div>
        
        <div className="order-1 lg:order-2 space-y-8">
          <div className="flex items-center gap-4 text-[#C5A059]">
            <Mic2 size={24} />
            <span className="uppercase tracking-[0.3em] text-xs font-bold">New Episode Out Now</span>
          </div>
          <h2 className="text-5xl font-bold leading-tight">
            Wheelmind: <br />
            The Intersection of <span className="gold-text italic">Music & Mind.</span>
          </h2>
          <p className="text-[#F5F5F1]/60 text-lg leading-relaxed">
            Exploring the deep psychological impacts of harmony and the therapeutic power of sound. Join Luke Wahl as he deconstructs mental health through a sonic lens.
          </p>
          <div className="pt-6">
            <button className="flex items-center gap-3 text-[#F5F5F1] border-b border-[#C5A059] pb-2 group hover:text-[#C5A059] transition-colors uppercase tracking-widest text-xs font-bold">
              Listen on Spotify <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

const Play: React.FC<{ className?: string, size?: number }> = ({ className, size = 24 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 5V19L19 12L8 5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default Podcast;
