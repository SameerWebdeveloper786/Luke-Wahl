
import React, { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import { ChevronDown, ShoppingBag } from 'lucide-react';

const accordionItems = [
  {
    title: "16-Year E-commerce Heritage",
    content: "Since the early days of digital retail, I've navigated the evolving landscape of E-commerce, building BoredomBuddy from a concept into a robust brand that understands market dynamics and consumer desire."
  },
  {
    title: "Strategic Brand Elevation",
    content: "We don't just sell products; we sell experiences. My approach integrates psychological insights with data-driven strategy to create lasting brand affinity and sustainable growth."
  },
  {
    title: "The Entrepreneurial Composer",
    content: "Business is a symphony. From supply chains to marketing funnels, I apply the same principles of harmony, rhythm, and tension found in my music to the structure of my ventures."
  }
];

const BoredomBuddy: React.FC = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <SectionWrapper className="bg-[#111]">
      <div className="grid lg:grid-cols-2 gap-24 items-start">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-[#C5A059]/10 rounded-full">
            <ShoppingBag className="text-[#C5A059]" size={16} />
            <span className="text-[#C5A059] uppercase tracking-widest text-[10px] font-black">Entrepreneurship</span>
          </div>
          <h2 className="text-5xl font-bold leading-tight">
            Elevating Brands: <br />
            The BoredomBuddy <span className="gold-text italic">Success.</span>
          </h2>
          <p className="text-[#F5F5F1]/50 text-lg leading-relaxed max-w-lg">
            A 16-year journey in the digital marketplace, blending creativity with commercial acumen to build ventures that resonate.
          </p>
          
          <div className="space-y-4 pt-8">
            {accordionItems.map((item, idx) => (
              <div key={idx} className="border-b border-[#F5F5F1]/10 pb-4">
                <button 
                  onClick={() => setOpenIndex(idx)}
                  className="w-full flex justify-between items-center text-left py-4 hover:text-[#C5A059] transition-colors"
                >
                  <span className="text-xl font-bold font-serif">{item.title}</span>
                  <ChevronDown className={`transition-transform duration-300 ${openIndex === idx ? 'rotate-180 text-[#C5A059]' : ''}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === idx ? 'max-h-40 opacity-100 mt-2' : 'max-h-0 opacity-0'}`}>
                  <p className="text-[#F5F5F1]/40 leading-relaxed pb-4">
                    {item.content}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 bg-gold-bg/10 rounded-2xl transform rotate-3 -z-10 group-hover:rotate-6 transition-transform" />
          <div className="bg-[#0A0A0A] p-4 rounded-2xl shadow-2xl">
            <img 
              src="https://picsum.photos/id/119/800/1000" 
              alt="Workspace and Entrepreneurship" 
              className="w-full h-auto rounded-xl grayscale brightness-75"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 bg-[#C5A059] text-[#0A0A0A] p-8 rounded-full font-bold shadow-2xl flex flex-col items-center justify-center w-40 h-40">
            <span className="text-3xl leading-none">16</span>
            <span className="text-[10px] uppercase tracking-widest mt-1">Years of</span>
            <span className="text-[10px] uppercase tracking-widest">Growth</span>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default BoredomBuddy;
