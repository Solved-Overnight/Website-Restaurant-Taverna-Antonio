import React, { useEffect, useState } from 'react';
import { Translation } from '../types';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  t: Translation['hero'];
}

const Hero: React.FC<HeroProps> = ({ t }) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay and Parallax Effect */}
      <div 
        className="absolute inset-0 z-0 will-change-transform"
        style={{ transform: `translateY(${offset * 0.5}px)` }}
      >
        <img 
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80" 
          alt="Italian Restaurant Ambience" 
          className="w-full h-full object-cover will-change-transform"
          style={{ transform: `scale(${1 + offset * 0.0004})` }}
        />
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <span className="block text-cream font-sans text-sm md:text-base tracking-[0.2em] uppercase mb-4 animate-fade-in">
          Ischia, Italia
        </span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-tight animate-fade-in-up drop-shadow-lg">
          {t.welcome}
        </h1>
        <p className="font-sans text-lg md:text-xl text-stone-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed animate-fade-in-up delay-100">
          {t.subtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up delay-200">
          <a 
            href="#contact" 
            onClick={(e) => scrollTo(e, 'contact')}
            className="bg-terra-cotta text-white font-serif text-lg px-8 py-3 rounded-sm hover:bg-terra-dark transition-all duration-300 transform hover:-translate-y-1 shadow-lg border border-terra-cotta"
          >
            {t.cta_book}
          </a>
          <a 
            href="tel:+39081984264" 
            className="bg-transparent text-white font-serif text-lg px-8 py-3 rounded-sm border border-white hover:bg-white hover:text-stone-900 transition-all duration-300 transform hover:-translate-y-1 shadow-lg backdrop-blur-sm"
          >
            {t.cta_call}
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-white animate-bounce opacity-70">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;