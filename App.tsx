import React, { useState } from 'react';
import { TRANSLATIONS } from './constants';
import { Language } from './types';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChef from './components/AIChef';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('it');
  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen bg-cream selection:bg-terra-cotta selection:text-white">
      <Header t={t.nav} lang={lang} setLang={setLang} />
      
      <main>
        <Hero t={t.hero} />
        <About t={t.about} />
        <Menu t={t.menu} />
        <Gallery t={t.nav} />
        <Reviews t={t.reviews} />
        <Contact t={t.contact} />
      </main>

      <Footer />
      <AIChef t={t.ai} lang={lang} />
    </div>
  );
};

export default App;
