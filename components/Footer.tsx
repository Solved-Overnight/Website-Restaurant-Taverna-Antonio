import React from 'react';
import { Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-800">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-serif text-3xl text-cream mb-6">Taverna Antonio</h2>
        <div className="flex justify-center gap-6 mb-8">
          <a href="#" className="hover:text-terra-cotta transition-colors"><Facebook /></a>
          <a href="#" className="hover:text-terra-cotta transition-colors"><Instagram /></a>
        </div>
        <p className="text-sm font-sans mb-4">
          Via Porto, 62, 80077 Ischia NA, Italy | +39 081 984 264
        </p>
        <p className="text-xs text-stone-600">
          © {new Date().getFullYear()} Taverna Antonio. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
