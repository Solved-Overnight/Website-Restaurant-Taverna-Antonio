import { MenuItem, Review, Translation } from './types';

export const RESTAURANT_INFO = {
  name: "Taverna Antonio",
  phone: "+39 081 984 264",
  address: "Via Porto, 62, 80077 Ischia NA, Italy",
  rating: 4.7,
  reviewCount: 605,
  mapLink: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3020.967803360431!2d13.942735276562477!3d40.7352999713898!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x133b1109a9366113%3A0x634597b81f337770!2sTaverna%20Antonio!5e0!3m2!1sen!2sus!4v1716300000000!5m2!1sen!2sus",
};

export const TRANSLATIONS: Record<'it' | 'en', Translation> = {
  it: {
    nav: {
      home: "Home",
      about: "Chi Siamo",
      menu: "Menù",
      gallery: "Galleria",
      reviews: "Recensioni",
      contact: "Contatti",
      book: "Prenota",
    },
    hero: {
      welcome: "Benvenuti alla Taverna Antonio",
      subtitle: "Sapori autentici di Ischia, dove la tradizione incontra il mare.",
      cta_book: "Prenota un Tavolo",
      cta_call: "Chiama Ora",
    },
    about: {
      title: "La Nostra Storia",
      content: "Nel cuore di Ischia, Taverna Antonio non è solo un ristorante, ma una casa. Da oltre tre generazioni, la nostra famiglia porta in tavola i sapori genuini dell'isola. Usiamo solo ingredienti freschissimi, pescato del giorno e verdure dei nostri orti. Qui, ogni piatto racconta una storia di passione, tradizione e amore per la cucina italiana.",
      signature: "La Famiglia Antonio",
    },
    menu: {
      title: "Il Nostro Menù",
      categories: {
        antipasti: "Antipasti",
        primi: "Primi Piatti",
        secondi: "Secondi Piatti",
        contorni: "Contorni",
        dolci: "Dolci",
        vini: "Vini",
      },
    },
    reviews: {
      title: "Cosa Dicono i Nostri Ospiti",
      subtitle: "Valutato 4.7 su 605 recensioni",
    },
    contact: {
      title: "Vieni a Trovarci",
      form_title: "Prenota il Tuo Tavolo",
      name: "Nome Completo",
      email: "Email",
      phone: "Telefono",
      date: "Data",
      guests: "Ospiti",
      message: "Messaggio (Opzionale)",
      submit: "Conferma Prenotazione",
      location: "Posizione",
      hours: "Orari di Apertura",
    },
    ai: {
      title: "Chiedi ad Antonio (AI)",
      placeholder: "Consigliami un vino per il pesce...",
      send: "Invia",
      disclaimer: "Antonio AI è un assistente virtuale alimentato da Gemini.",
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      menu: "Menu",
      gallery: "Gallery",
      reviews: "Reviews",
      contact: "Contact",
      book: "Book Now",
    },
    hero: {
      welcome: "Welcome to Taverna Antonio",
      subtitle: "Authentic flavors of Ischia, where tradition meets the sea.",
      cta_book: "Reserve a Table",
      cta_call: "Call Now",
    },
    about: {
      title: "Our Story",
      content: "In the heart of Ischia, Taverna Antonio is not just a restaurant, but a home. For over three generations, our family has brought the genuine flavors of the island to the table. We use only the freshest ingredients, catch of the day, and vegetables from our gardens. Here, every dish tells a story of passion, tradition, and love for Italian cuisine.",
      signature: "The Antonio Family",
    },
    menu: {
      title: "Our Menu",
      categories: {
        antipasti: "Starters",
        primi: "First Courses",
        secondi: "Main Courses",
        contorni: "Sides",
        dolci: "Desserts",
        vini: "Wines",
      },
    },
    reviews: {
      title: "What Our Guests Say",
      subtitle: "Rated 4.7 out of 605 reviews",
    },
    contact: {
      title: "Visit Us",
      form_title: "Reserve Your Table",
      name: "Full Name",
      email: "Email",
      phone: "Phone",
      date: "Date",
      guests: "Guests",
      message: "Message (Optional)",
      submit: "Confirm Reservation",
      location: "Location",
      hours: "Opening Hours",
    },
    ai: {
      title: "Ask Antonio (AI)",
      placeholder: "Recommend a wine for seafood...",
      send: "Send",
      disclaimer: "Antonio AI is a virtual assistant powered by Gemini.",
    }
  },
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Bruschetta al Pomodoro',
    description: 'Pane casereccio tostato, pomodorini del Piennolo, basilico fresco, olio EVO.',
    price: '€8.00',
    category: 'antipasti',
    image: 'https://picsum.photos/id/1080/400/300'
  },
  {
    id: '2',
    name: 'Impepata di Cozze',
    description: 'Cozze fresche, pepe nero, prezzemolo, limone di Ischia.',
    price: '€14.00',
    category: 'antipasti',
    image: 'https://picsum.photos/id/292/400/300'
  },
  {
    id: '3',
    name: 'Coniglio all’Ischitana',
    description: 'Specialità dell’isola. Coniglio cucinato nel tegame di terracotta con pomodorini, aglio e spezie.',
    price: '€22.00',
    category: 'secondi',
    image: 'https://picsum.photos/id/102/400/300'
  },
  {
    id: '4',
    name: 'Spaghetti alle Vongole',
    description: 'Vongole veraci, aglio, olio, prezzemolo e un tocco di peperoncino.',
    price: '€18.00',
    category: 'primi',
    image: 'https://picsum.photos/id/493/400/300'
  },
  {
    id: '5',
    name: 'Linguine all’Astice',
    description: 'Pasta fresca con mezzo astice, pomodorini freschi e salsa bisque.',
    price: '€28.00',
    category: 'primi',
    image: 'https://picsum.photos/id/22/400/300'
  },
  {
    id: '6',
    name: 'Babà al Rum',
    description: 'Classico babà napoletano inzuppato al rum, servito con panna.',
    price: '€7.00',
    category: 'dolci',
    image: 'https://picsum.photos/id/431/400/300'
  },
  {
    id: '7',
    name: 'Biancolella d’Ischia',
    description: 'Vino bianco locale, fresco e fruttato, perfetto per il pesce.',
    price: '€25.00',
    category: 'vini',
  },
  {
    id: '8',
    name: 'Grigliata Mista di Pesce',
    description: 'Gamberoni, calamari e pescato del giorno alla brace.',
    price: '€30.00',
    category: 'secondi',
    image: 'https://picsum.photos/id/305/400/300'
  }
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Giuseppe Rossi',
    rating: 5,
    text: 'Un’esperienza indimenticabile. Il coniglio all’ischitana è il migliore che abbia mai mangiato. Atmosfera magica.',
    date: '2 settimane fa'
  },
  {
    id: '2',
    author: 'Sarah Johnson',
    rating: 5,
    text: 'Authentic Italian vibe. The staff treated us like family. The wine selection is superb!',
    date: '1 mese fa'
  },
  {
    id: '3',
    author: 'Marco Bianchi',
    rating: 4,
    text: 'Pesce freschissimo e location molto curata. Prezzi onesti per la qualità offerta.',
    date: '3 mesi fa'
  }
];
