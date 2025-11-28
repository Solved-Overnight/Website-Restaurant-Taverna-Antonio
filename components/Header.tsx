import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { Translation, Language } from '../types';

interface HeaderProps {
  t: Translation['nav'];
  lang: Language;
  setLang: (l: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ t, lang, setLang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const navLinks = [
    { label: t.home, href: '#home' },
    { label: t.about, href: '#about' },
    { label: t.menu, href: '#menu' },
    { label: t.gallery, href: '#gallery' },
    { label: t.reviews, href: '#reviews' },
    { label: t.contact, href: '#contact' },
  ];

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-cream/95 backdrop-blur-sm shadow-md py-2' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <div className={`font-serif text-2xl md:text-3xl font-bold tracking-wide ${isScrolled ? 'text-wine-red' : 'text-cream drop-shadow-md'}`}>
          Taverna Antonio
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              onClick={(e) => handleNavClick(e, link.href)}
              className={`font-sans text-sm tracking-wider uppercase hover:text-terra-cotta transition-colors ${
                isScrolled ? 'text-stone-800' : 'text-white drop-shadow-sm'
              }`}
            >
              {link.label}
            </a>
          ))}
          
          <button 
            onClick={() => setLang(lang === 'it' ? 'en' : 'it')}
            className={`flex items-center gap-1 font-sans text-xs uppercase border px-2 py-1 rounded transition-colors ${
              isScrolled ? 'border-stone-800 text-stone-800 hover:bg-stone-800 hover:text-white' : 'border-white text-white hover:bg-white hover:text-stone-800'
            }`}
          >
            <Globe size={14} />
            {lang.toUpperCase()}
          </button>

          <a 
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="bg-terra-cotta text-white font-serif px-6 py-2 rounded-full hover:bg-terra-dark transition-colors shadow-lg"
          >
            {t.book}
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center gap-4">
           <button 
            onClick={() => setLang(lang === 'it' ? 'en' : 'it')}
            className={`flex items-center gap-1 font-sans text-xs uppercase border px-2 py-1 rounded ${
              isScrolled ? 'border-stone-800 text-stone-800' : 'border-white text-white'
            }`}
          >
            {lang.toUpperCase()}
          </button>
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className={isScrolled ? 'text-stone-800' : 'text-white'}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-cream border-t border-stone-warm shadow-xl flex flex-col items-center py-8 gap-6 animate-fade-in-down">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href} 
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-serif text-xl text-stone-800 hover:text-terra-cotta"
            >
              {link.label}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={(e) => handleNavClick(e, '#contact')}
            className="bg-terra-cotta text-white font-serif px-8 py-3 rounded-full hover:bg-terra-dark shadow-md"
          >
            {t.book}
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;