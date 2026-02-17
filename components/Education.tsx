
import React from 'react';
import SectionWrapper from './SectionWrapper';

const Education: React.FC = () => {
  return (
    <SectionWrapper className="relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-24 -mt-24 opacity-5 pointer-events-none">
        <h3 className="text-[200px] font-bold uppercase tracking-tighter">Piano</h3>
      </div>
      
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="w-full md:w-1/3">
           <div className="space-y-12">
              <div className="relative">
                <div className="text-[80px] font-bold text-[#C5A059]/10 absolute -top-12 left-0 leading-none">01</div>
                <h4 className="text-2xl font-bold mb-4">Precision Technique</h4>
                <p className="text-[#F5F5F1]/50 text-sm leading-relaxed">Classical foundations met with modern interpretation to build effortless proficiency.</p>
              </div>
              <div className="relative">
                <div className="text-[80px] font-bold text-[#C5A059]/10 absolute -top-12 left-0 leading-none">02</div>
                <h4 className="text-2xl font-bold mb-4">Emotional Connection</h4>
                <p className="text-[#F5F5F1]/50 text-sm leading-relaxed">Learning to breathe through the keys and communicate beyond the sheet music.</p>
              </div>
           </div>
        </div>

        <div className="w-full md:w-2/3 space-y-8">
          <h2 className="text-5xl font-bold leading-tight">
            Connecting generations through the <span className="gold-text italic">power of keys.</span>
          </h2>
          <p className="text-xl text-[#F5F5F1]/70 leading-relaxed max-w-2xl">
            My teaching philosophy isn't just about notes; it's about narrative. From the first touch of a key to the final reverberation, we explore the language of the soul.
          </p>
          <div className="aspect-[16/7] overflow-hidden rounded-lg">
             <img 
               src="https://picsum.photos/id/2/1200/500" 
               alt="Piano Keys" 
               className="w-full h-full object-cover grayscale contrast-125 brightness-75 hover:scale-105 transition-transform duration-1000"
             />
          </div>
          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-[#F5F5F1]/10">
            <div>
              <p className="text-4xl font-bold gold-text font-serif">15+</p>
              <p className="uppercase text-[10px] tracking-[0.2em] opacity-40 font-bold">Years Teaching</p>
            </div>
            <div>
              <p className="text-4xl font-bold gold-text font-serif">500+</p>
              <p className="uppercase text-[10px] tracking-[0.2em] opacity-40 font-bold">Students Guided</p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Education;
