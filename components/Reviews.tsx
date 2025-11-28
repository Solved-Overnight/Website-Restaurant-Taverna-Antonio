import React, { useState, useEffect } from 'react';
import { Translation } from '../types';
import { REVIEWS } from '../constants';
import { Star, Quote } from 'lucide-react';

interface ReviewsProps {
  t: Translation['reviews'];
}

const Reviews: React.FC<ReviewsProps> = ({ t }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="reviews" className="py-24 bg-olive-green text-cream relative overflow-hidden">
       {/* Decorative Elements */}
       <Quote className="absolute top-10 left-10 text-white/10 w-32 h-32" />
       <Quote className="absolute bottom-10 right-10 text-white/10 w-32 h-32 rotate-180" />

      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="font-serif text-4xl mb-4">{t.title}</h2>
        <div className="flex justify-center items-center gap-1 mb-2 text-yellow-400">
           {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" size={20} />)}
        </div>
        <p className="font-sans text-olive-light text-sm tracking-wider uppercase mb-16">{t.subtitle}</p>

        <div className="max-w-3xl mx-auto min-h-[200px]">
            <div className="transition-opacity duration-500 ease-in-out">
                <p className="font-serif text-2xl md:text-3xl italic leading-relaxed mb-8">
                  "{REVIEWS[currentIndex].text}"
                </p>
                <div className="font-sans font-bold text-lg text-white">
                  — {REVIEWS[currentIndex].author}
                </div>
                <div className="text-sm text-olive-light mt-1">
                  {REVIEWS[currentIndex].date}
                </div>
            </div>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {REVIEWS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-colors ${
                idx === currentIndex ? 'bg-cream' : 'bg-olive-light/30'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
