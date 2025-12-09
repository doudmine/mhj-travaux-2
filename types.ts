
export type Language = 'en' | 'fr' | 'ar' | 'ber';

export interface ServiceItem {
  id: string;
  title: string;
  description?: string;
  image: string;
}

export interface Review {
  author: string;
  date: string;
  rating: number;
  content: string;
  verified: boolean;
  source: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum Section {
  HOME = 'home',
  ABOUT = 'about',
  SERVICES = 'services',
  GALLERY = 'gallery',
  REVIEWS = 'reviews',
  CONTACT = 'contact',
  PRESENTATION_PAGE = 'presentation-page',
  SERVICES_PAGE = 'services-page',
  GALLERY_PAGE = 'gallery-page',
  CONTACT_PAGE = 'contact-page',
  STORY_PAGE = 'story-page',
  STATS_PAGE = 'stats-page'
}

export interface GalleryItem {
  image: string;
  title: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

// Data structure for the Stats page
export interface MarketData {
  region: string;
  type: string; // e.g., Villa, Appartement
  size: string; // Envergure: PT, MT, GT, etc.
  values: number[]; // Array of values from 2001 to 2019
}

export interface TranslationStructure {
  company: {
    name: string;
    subtitle: string;
    phone: string;
    address: string;
    perimeter: string;
    description: string;
    email: string;
  };
  nav: {
    presentation: string;
    services: string;
    gallery: string;
    projects: string;
    contact: string;
    stats: string;
    home: string;
  };
  hero: {
    mainTitle: string;
    cardText: string;
    viewMore: string;
    circleText: string;
  };
  about: {
    customInteriors: string;
    modernMinimalist: string;
    expertise: string;
    galleryTitle: string;
    galleryText: string;
    bestQuality: string;
    artistryTitle: string;
    stats: {
      products: string;
      projects: string;
      customers: string;
      rank: string;
    };
    elegance: string;
    timeless: string;
    modernCharmTitle: string;
    aboutUs: string;
  };
  presentationPage: {
    title: string;
    subtitle: string;
    storyTitle: string;
    storyContent: string;
    visionTitle: string;
    visionContent: string;
    valuesTitle: string;
    values: ValueItem[];
  };
  servicesPage: {
    heroTitle: string;
    heroSubtitle: string;
    introTitle: string;
    introText: string;
    ctaTitle: string;
    ctaButton: string;
  };
  galleryPage: {
    title: string;
    subtitle: string;
    categories: {
      all: string;
      residential: string;
      commercial: string;
      kitchen: string;
    };
  };
  contactPage: {
    heroTitle: string;
    heroSubtitle: string;
    formTitle: string;
    infoTitle: string;
    labels: {
      name: string;
      email: string;
      phone: string;
      subject: string;
      message: string;
    };
    placeholders: {
      name: string;
      email: string;
      phone: string;
      subject: string;
      message: string;
    };
    submit: string;
    visitUs: string;
  };
  storyPage: {
    heroTitle: string;
    heroSubtitle: string;
    timelineTitle: string;
    timeline: TimelineItem[];
    founderTitle: string;
    founderQuote: string;
    craftsmanshipTitle: string;
    craftsmanshipText: string;
  };
  statsPage: {
    heroTitle: string;
    heroSubtitle: string;
    introTitle: string;
    introText: string;
    filters: {
      region: string;
      type: string;
      metric: string;
    };
    chartTitle: string;
    insights: {
      growth: string;
      peak: string;
      average: string;
    };
  };
  services: {
    title: string;
    subtitle: string;
    items: ServiceItem[];
    seeMore: string;
  };
  gallery: {
    title: string;
    viewMore: string;
    items: GalleryItem[];
  };
  reviews: {
    title: string;
    featured: string;
    verified: string;
    metrics: {
      quality: string;
      deadlines: string;
      cost: string;
      contact: string;
    }
  };
  contact: {
    title: string;
    subtitle: string;
    phoneLabel: string;
    addressLabel: string;
    formTitle: string;
    sendButton: string;
    footer: {
      about: string;
      customerService: string;
      social: string;
      links: {
        story: string;
        locator: string;
        sustainability: string;
        careers: string;
        prices: string;
        shipping: string;
        returns: string;
        terms: string;
      }
    }
  };
  gemini: {
    initialMessage: string;
    placeholder: string;
    title: string;
    subtitle: string;
  };
  testimonial: Review;
}
