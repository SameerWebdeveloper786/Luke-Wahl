
import React from 'react';
import SectionWrapper from './SectionWrapper';
import { Play } from 'lucide-react';

const albums = [
  { 
    title: 'Gravity Falls For You', 
    year: '2023', 
    img: 'https://picsum.photos/id/1082/600/600',
    description: 'An exploration of falling in love with the weight of the world.'
  },
  { 
    title: 'Space Walks With Me', 
    year: '2022', 
    img: 'https://picsum.photos/id/903/600/600',
    description: 'Ambient textures capturing the silence of the void.'
  },
  { 
    title: 'Time Heals Unlike Us', 
    year: '2024', 
    img: 'https://picsum.photos/id/660/600/600',
    description: 'Chamber music for the modern melancholic.'
  },
];

const Discography: React.FC = () => {
  return (
    <SectionWrapper id="discography">
      <div className="mb-16">
        <h2 className="text-5xl font-bold mb-4">Featured <span className="gold-text">Discography</span></h2>
        <div className="w-24 h-1 gold-bg mb-8"></div>
        <p className="text-[#F5F5F1]/60 max-w-2xl leading-relaxed">
          Each project is a chapter in a lifelong pursuit of harmonic clarity. Discover the soundtracks of introspective exploration.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {albums.map((album, idx) => (
          <div key={idx} className="group relative overflow-hidden bg-[#111]">
            <div className="aspect-square overflow-hidden relative">
              <img 
                src={album.img} 
                alt={album.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale" 
              />
              <div className="absolute inset-0 bg-[#0A0A0A]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button className="bg-[#C5A059] p-6 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                  <Play className="text-[#0A0A0A] fill-current" size={32} />
                </button>
              </div>
            </div>
            <div className="p-8">
              <p className="text-[#C5A059] text-xs font-bold tracking-widest uppercase mb-2">{album.year}</p>
              <h4 className="text-2xl font-serif font-bold mb-3">{album.title}</h4>
              <p className="text-[#F5F5F1]/50 text-sm leading-relaxed">{album.description}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Discography;
