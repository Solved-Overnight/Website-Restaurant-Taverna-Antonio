import React from 'react';
import { Translation } from '../types';
import { RESTAURANT_INFO } from '../constants';
import { MapPin, Phone, Clock } from 'lucide-react';

interface ContactProps {
  t: Translation['contact'];
}

const Contact: React.FC<ContactProps> = ({ t }) => {
  return (
    <section id="contact" className="py-20 bg-stone-100">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl text-stone-800 mb-4">{t.title}</h2>
          <div className="w-16 h-0.5 bg-terra-cotta mx-auto"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 bg-white shadow-xl rounded-xl overflow-hidden">
          
          {/* Reservation Form */}
          <div className="lg:w-1/2 p-8 md:p-12">
            <h3 className="font-serif text-3xl text-wine-red mb-8">{t.form_title}</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-sans text-stone-500 uppercase tracking-wider mb-2">{t.name}</label>
                  <input type="text" className="w-full border-b border-stone-300 focus:border-terra-cotta outline-none py-2 bg-transparent transition-colors" />
                </div>
                 <div>
                  <label className="block text-sm font-sans text-stone-500 uppercase tracking-wider mb-2">{t.email}</label>
                  <input type="email" className="w-full border-b border-stone-300 focus:border-terra-cotta outline-none py-2 bg-transparent transition-colors" />
                </div>
              </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-sans text-stone-500 uppercase tracking-wider mb-2">{t.phone}</label>
                  <input type="tel" className="w-full border-b border-stone-300 focus:border-terra-cotta outline-none py-2 bg-transparent transition-colors" />
                </div>
                 <div>
                  <label className="block text-sm font-sans text-stone-500 uppercase tracking-wider mb-2">{t.guests}</label>
                  <select className="w-full border-b border-stone-300 focus:border-terra-cotta outline-none py-2 bg-transparent transition-colors">
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5</option>
                    <option>6+</option>
                  </select>
                </div>
              </div>

              <div>
                  <label className="block text-sm font-sans text-stone-500 uppercase tracking-wider mb-2">{t.date}</label>
                  <input type="datetime-local" className="w-full border-b border-stone-300 focus:border-terra-cotta outline-none py-2 bg-transparent transition-colors" />
              </div>

               <div>
                  <label className="block text-sm font-sans text-stone-500 uppercase tracking-wider mb-2">{t.message}</label>
                  <textarea rows={3} className="w-full border-b border-stone-300 focus:border-terra-cotta outline-none py-2 bg-transparent transition-colors"></textarea>
              </div>

              <button className="w-full bg-terra-cotta text-white font-serif text-lg py-4 rounded-sm hover:bg-terra-dark transition-all duration-300 shadow-md">
                {t.submit}
              </button>
            </form>
          </div>

          {/* Info & Map */}
          <div className="lg:w-1/2 bg-stone-800 text-cream p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
             {/* Info */}
             <div className="space-y-8 relative z-10">
                <div className="flex items-start gap-4">
                  <MapPin className="text-terra-cotta shrink-0 mt-1" />
                  <div>
                    <h4 className="font-serif text-xl mb-1">{t.location}</h4>
                    <p className="font-sans text-stone-300 font-light">{RESTAURANT_INFO.address}</p>
                    <p className="font-sans text-stone-400 text-sm mt-1">Plus Code: PWVV+P2 Ischia</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="text-terra-cotta shrink-0 mt-1" />
                  <div>
                     <h4 className="font-serif text-xl mb-1">{t.phone}</h4>
                     <a href={`tel:${RESTAURANT_INFO.phone}`} className="font-sans text-stone-300 font-light hover:text-white transition-colors">
                       {RESTAURANT_INFO.phone}
                     </a>
                  </div>
                </div>

                 <div className="flex items-start gap-4">
                  <Clock className="text-terra-cotta shrink-0 mt-1" />
                  <div>
                     <h4 className="font-serif text-xl mb-1">{t.hours}</h4>
                     <p className="font-sans text-stone-300 font-light">Lun - Dom: 12:00 - 15:00, 19:00 - 23:30</p>
                  </div>
                </div>
             </div>

             {/* Map Embed */}
             <div className="w-full h-64 mt-8 rounded-lg overflow-hidden border border-stone-600 relative z-10">
                <iframe 
                  src={RESTAURANT_INFO.mapLink}
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
             </div>

             {/* BG Decoration */}
             <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-terra-cotta/10 rounded-full blur-3xl z-0"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
