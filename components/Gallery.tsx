import React from 'react';
import { Translation } from '../types';

interface GalleryProps {
  t: Translation['nav']; // Using nav translation for title "Galleria"
}

const Gallery: React.FC<GalleryProps> = ({ t }) => {
  const images = [
    "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", // Drink/View
    "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", // Pasta
    "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", // Interior
    "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", // Fish
    "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", // Cannoli/Sweet
    "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80", // Cinque Terre vibe (Ischia similar)
  ];

  return (
    <section id="gallery" className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
           <h2 className="font-serif text-4xl md:text-5xl text-stone-800 mb-4">{t.gallery}</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          {images.map((src, index) => (
            <div 
              key={index} 
              className={`relative overflow-hidden group rounded-sm shadow-md cursor-pointer ${
                index === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/20 transition-all duration-300 z-10"></div>
              <img 
                src={src} 
                alt="Taverna Antonio Atmosphere" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                style={{ minHeight: index === 0 ? '400px' : '200px' }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
