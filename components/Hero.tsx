
import React from 'react';
import SectionWrapper from './SectionWrapper';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <SectionWrapper className="min-h-screen flex flex-col justify-center pt-32 pb-16">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="text-[#C5A059] uppercase tracking-[0.3em] text-sm font-semibold mb-6"
          >
            The Artist & Educator
          </motion.p>
          <h1 className="text-6xl md:text-8xl font-bold leading-tight mb-8">
            Luke Wahl: <br />
            <span className="italic gold-text">Emotional</span> <br />
            Clarity.
          </h1>
          <p className="text-xl md:text-2xl text-[#F5F5F1]/70 font-light max-w-xl mb-10 leading-relaxed">
            Composer, Educator, and Creator of the world’s longest solo music playlist. Bringing deep resonance to everyday life.
          </p>
          <div className="flex gap-6">
            <button className="gold-bg text-[#0A0A0A] px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-[#F5F5F1] transition-colors">
              Explore Works
            </button>
            <button className="border border-[#F5F5F1]/20 text-[#F5F5F1] px-8 py-4 text-sm font-bold uppercase tracking-widest hover:border-[#C5A059] transition-colors">
              Our Vision
            </button>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent z-10" />
          <img 
            src="https://picsum.photos/id/452/800/1000" 
            alt="Moody Studio Atmosphere" 
            className="w-full h-full object-cover grayscale brightness-50 group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute bottom-12 left-12 z-20">
            <p className="font-serif text-3xl italic gold-text">"Music is the bridge between <br /> the silent and the felt."</p>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Hero;
