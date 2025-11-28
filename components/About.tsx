import React from 'react';
import { Translation } from '../types';

interface AboutProps {
  t: Translation['about'];
}

const About: React.FC<AboutProps> = ({ t }) => {
  return (
    <section id="about" className="py-20 md:py-32 bg-cream text-stone-800">
      <div className="container mx-auto px-4 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Text Content */}
          <div className="lg:w-1/2 text-center lg:text-left order-2 lg:order-1">
            <h2 className="font-serif text-4xl md:text-5xl text-wine-red mb-8 italic">
              {t.title}
            </h2>
            <div className="w-24 h-1 bg-terra-cotta mx-auto lg:mx-0 mb-8"></div>
            <p className="font-sans text-lg leading-loose text-stone-600 mb-8">
              {t.content}
            </p>
            <div className="font-serif text-2xl text-olive-green italic">
              - {t.signature}
            </div>
          </div>

          {/* Image Collage */}
          <div className="lg:w-1/2 relative order-1 lg:order-2 h-[400px] lg:h-[500px] w-full max-w-lg lg:max-w-none mx-auto">
             <div className="absolute top-0 right-0 w-3/4 h-3/4 overflow-hidden rounded-lg shadow-xl z-10 border-4 border-white transform rotate-3 transition-transform hover:rotate-0 duration-500">
              <img 
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                alt="Ischia Coast" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 left-0 w-3/4 h-3/4 overflow-hidden rounded-lg shadow-xl z-20 border-4 border-white transform -rotate-3 transition-transform hover:rotate-0 duration-500">
              <img 
                src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                alt="Fresh Pasta" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
