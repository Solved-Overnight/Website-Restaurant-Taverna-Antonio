import React, { useState } from 'react';
import { Translation, MenuItem } from '../types';
import { MENU_ITEMS } from '../constants';

interface MenuProps {
  t: Translation['menu'];
}

const Menu: React.FC<MenuProps> = ({ t }) => {
  const [activeCategory, setActiveCategory] = useState<MenuItem['category']>('antipasti');

  const categories: MenuItem['category'][] = ['antipasti', 'primi', 'secondi', 'contorni', 'dolci', 'vini'];

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-20 md:py-32 bg-stone-warm/20 relative">
       {/* Background pattern */}
       <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#722F37 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="font-sans uppercase tracking-widest text-terra-cotta text-sm mb-2 block">Taverna Antonio</span>
          <h2 className="font-serif text-5xl text-stone-800">{t.title}</h2>
          <div className="w-16 h-0.5 bg-stone-800 mx-auto mt-6"></div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-serif text-lg md:text-xl italic px-4 py-2 transition-all duration-300 border-b-2 ${
                activeCategory === cat 
                  ? 'border-terra-cotta text-terra-cotta' 
                  : 'border-transparent text-stone-500 hover:text-stone-800'
              }`}
            >
              {t.categories[cat]}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 max-w-5xl mx-auto">
          {filteredItems.map((item) => (
            <div key={item.id} className="group">
              <div className="flex justify-between items-baseline mb-2 relative">
                <h3 className="font-serif text-2xl text-stone-800 group-hover:text-terra-cotta transition-colors bg-stone-warm/20 pr-2 z-10 relative inline-block">
                  {item.name}
                </h3>
                {/* Dotted line leader */}
                <div className="absolute bottom-1.5 left-0 w-full border-b-2 border-dotted border-stone-300 -z-0"></div>
                <span className="font-bold text-lg text-wine-red pl-2 bg-stone-warm/20 z-10 relative">{item.price}</span>
              </div>
              <p className="font-sans text-stone-600 italic text-sm md:text-base leading-relaxed">
                {item.description}
              </p>
              {item.image && (
                 <div className="mt-4 overflow-hidden rounded-md h-0 group-hover:h-48 transition-all duration-500 ease-in-out opacity-0 group-hover:opacity-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                 </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
