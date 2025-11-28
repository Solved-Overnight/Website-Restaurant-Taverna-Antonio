export type Language = 'it' | 'en';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'antipasti' | 'primi' | 'secondi' | 'contorni' | 'dolci' | 'vini';
  image?: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface Translation {
  nav: {
    home: string;
    about: string;
    menu: string;
    gallery: string;
    reviews: string;
    contact: string;
    book: string;
  };
  hero: {
    welcome: string;
    subtitle: string;
    cta_book: string;
    cta_call: string;
  };
  about: {
    title: string;
    content: string;
    signature: string;
  };
  menu: {
    title: string;
    categories: {
      antipasti: string;
      primi: string;
      secondi: string;
      contorni: string;
      dolci: string;
      vini: string;
    };
  };
  reviews: {
    title: string;
    subtitle: string;
  };
  contact: {
    title: string;
    form_title: string;
    name: string;
    email: string;
    phone: string;
    date: string;
    guests: string;
    message: string;
    submit: string;
    location: string;
    hours: string;
  };
  ai: {
    title: string;
    placeholder: string;
    send: string;
    disclaimer: string;
  }
}
