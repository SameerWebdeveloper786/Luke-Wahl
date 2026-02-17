
import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Trophy, ArrowRight } from 'lucide-react';

const RecordHolder: React.FC = () => {
  return (
    <SectionWrapper className="relative py-0 px-0 md:px-0 lg:px-0 overflow-hidden">
      <div className="relative min-h-[80vh] flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/101/1920/1080" 
            alt="Endless Music" 
            className="w-full h-full object-cover grayscale opacity-20 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-transparent to-[#0A0A0A]" />
        </div>

        <div className="relative z-10 text-center max-w-4xl px-6 space-y-8">
          <div className="inline-flex items-center gap-2 text-[#C5A059] mb-4">
            <Trophy size={32} strokeWidth={1} />
            <span className="uppercase tracking-[0.4em] text-sm font-bold">World Record Solo Project</span>
          </div>
          <h2 className="text-6xl md:text-9xl font-bold font-serif leading-none">
            200 HOURS <br />
            OF <span className="gold-text">PURE SOLO.</span>
          </h2>
          <p className="text-xl md:text-2xl text-[#F5F5F1]/70 font-light max-w-2xl mx-auto italic">
            2,500+ Original Songs. One Playlist. A lifetime of harmonic exploration compiled into the world's longest solo musical journey.
          </p>
          <div className="flex flex-wrap justify-center gap-6 pt-10">
            <a 
              href="https://youtube.com" 
              className="bg-[#F5F5F1] text-[#0A0A0A] px-12 py-5 rounded-full font-bold uppercase tracking-widest text-xs flex items-center gap-3 hover:bg-[#C5A059] transition-all hover:scale-105"
            >
              Experience the Marathon <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default RecordHolder;
