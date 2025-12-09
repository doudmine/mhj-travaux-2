
import { TranslationStructure, MarketData } from './types';

const SHARED_IMAGES = {
  service1: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop",
  service2: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop",
  service3: "https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=1000&auto=format&fit=crop",
  service4: "https://images.unsplash.com/photo-1584622050111-993a426fbf0a?q=80&w=1000&auto=format&fit=crop",
  service5: "https://images.unsplash.com/photo-1615873968403-89e068629265?q=80&w=1000&auto=format&fit=crop",
  service6: "https://images.unsplash.com/photo-1504384308090-c54be385263d?q=80&w=1000&auto=format&fit=crop",
  gallery1: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
  gallery2: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
  gallery3: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=800&auto=format&fit=crop",
  gallery4: "https://images.unsplash.com/photo-1616137466211-f939a420be84?q=80&w=800&auto=format&fit=crop",
  gallery5: "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=800&auto=format&fit=crop",
  gallery6: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=800&auto=format&fit=crop",
};

// Data extracted from the provided CSV (Selection of key regions and averages)
export const MARKET_DATA: MarketData[] = [
  // Casablanca Settat
  { region: "Casablanca Settat", type: "Villa", size: "Average (MT)", values: [8799,9034,8731,8765,9253,10283,11622,12897,13472,13736,14289,14120,14312,14559,14106,14110,14223,14179,14299] },
  { region: "Casablanca Settat", type: "Appartement standing", size: "Average (MT)", values: [4708,4776,4792,4869,4787,4901,5070,5348,5493,5584,5669,5683,5720,5776,5697,5777,5844,5867,5950] },
  { region: "Casablanca Settat", type: "Appartement économique", size: "Average (MT)", values: [1844,1891,1857,1905,1996,2016,2038,2190,2286,2447,2544,2656,2725,2782,2777,2798,2849,2886,2934] },
  
  // Rabat Salé Kénitra
  { region: "Rabat Salé Kénitra", type: "Villa", size: "Average (MT)", values: [6317,6541,6826,7197,7224,7341,7562,7737,7823,7979,8091,8281,8444,8616,8692,8883,8916,8997,9129] },
  { region: "Rabat Salé Kénitra", type: "Appartement standing", size: "Average (MT)", values: [2689,2783,2799,2894,2914,2942,3009,3152,3202,3231,3303,3475,3599,3724,3835,3939,3975,4030,4100] },
  
  // Souss Massa
  { region: "Souss Massa", type: "Villa", size: "Average (MT)", values: [5261,5501,5553,5811,6098,6571,6917,7383,7357,7514,7563,7488,7559,7577,7670,7762,7814,7861,7833] },
  { region: "Souss Massa", type: "Appartement standing", size: "Average (MT)", values: [2432,2455,2632,2821,2967,2916,2796,2901,2923,3006,3061,3103,3193,3233,3290,3393,3440,3481,3524] },
  
  // Marrakech Safi
  { region: "Marrakech Safi", type: "Villa", size: "Average (MT)", values: [4662,5221,5547,5760,5957,6323,6961,7237,7498,7572,7704,8153,8342,8513,8577,8603,8590,8719,8801] },
  { region: "Marrakech Safi", type: "Appartement standing", size: "Average (MT)", values: [2232,2449,2620,2796,2928,3038,3231,3381,3551,3896,4067,3964,3985,4102,4179,4247,4269,4334,4404] },
  
  // Tanger Tétouan Al Hoceima
  { region: "Tanger Tétouan Al Hoceima", type: "Villa", size: "Average (MT)", values: [7360,7173,7478,7474,7001,7080,6974,7328,7266,7788,7959,7955,8038,8105,8225,8311,8430,8539,8671] },
  { region: "Tanger Tétouan Al Hoceima", type: "Appartement standing", size: "Average (MT)", values: [2730,2653,2828,2852,3017,3187,3298,3370,3125,3222,3404,3515,3521,3650,3748,3848,3952,4020,4085] },

  // National Average
  { region: "National", type: "Villa", size: "Average (MT)", values: [5889,6078,6150,6275,6492,6908,7394,7884,8086,8309,8532,8590,8705,8853,8940,9016,9098,9147,9245] }
];

export const TRANSLATIONS: { en: TranslationStructure; fr: TranslationStructure; ar: TranslationStructure; ber: TranslationStructure } = {
  en: {
    company: {
      name: "MHJ WORKS",
      subtitle: "Construction & Development",
      phone: "06 61 11 15 92",
      address: "Hay Amzil, Block B, No. 97, Bensergao - Agadir",
      perimeter: "All of Morocco",
      description: "MHJ Travaux, based in Agadir, is a company specializing in construction and interior design. We work on all types of projects, both new builds and renovations, with recognized expertise in custom-designed kitchens, dressing rooms, and bathrooms. Our specialty: combining robust construction techniques with contemporary joinery to create functional, elegant spaces tailored to your needs.",
      email: "contact@mhjworks.com"
    },
    nav: {
      home: "Home",
      presentation: "Presentation",
      services: "Services",
      gallery: "Gallery",
      projects: "Projects",
      contact: "Contact",
      stats: "Market Stats"
    },
    hero: {
      mainTitle: "Renovation",
      cardText: "Crafting spaces that harmonize modern aesthetics with timeless elegance, our interior designs breathe life into every room.",
      viewMore: "View More",
      circleText: "• Modern • Minimalist • Design"
    },
    about: {
      customInteriors: "Custom Interiors",
      modernMinimalist: "Modern \n Minimalist",
      expertise: "Expertise",
      galleryTitle: "Into a gallery \n of elegance",
      galleryText: "Aesthetic furniture and construction where every piece tells a story of style.",
      bestQuality: "Best Quality",
      artistryTitle: "Indulge in the artistry \n of everyday living",
      stats: {
        products: "Products",
        projects: "Projects",
        customers: "Satisfied Customers",
        rank: "Top 1 in Agadir"
      },
      elegance: "Elegance",
      timeless: "Timeless",
      modernCharmTitle: "Modern Style \n Timeless Charm",
      aboutUs: "About Us"
    },
    presentationPage: {
      title: "Our Essence",
      subtitle: "Building Legacy & Trust",
      storyTitle: "Our Story",
      storyContent: "Founded in the heart of Agadir, MHJ WORKS began with a simple vision: to bridge the gap between robust construction and refined interior design. Over the years, we have evolved from a local workshop to a premier development firm serving clients across Morocco. Our journey is defined by a relentless pursuit of perfection and a deep respect for craftsmanship.",
      visionTitle: "Our Vision",
      visionContent: "We believe that every space has a soul. Our mission is to unlock that potential through innovative design and structural integrity. Whether it's a luxury villa or a modern workspace, we approach every project as a unique masterpiece.",
      valuesTitle: "Our Core Values",
      values: [
        { title: "Excellence", description: "We do not compromise on quality. Every material is selected with care." },
        { title: "Integrity", description: "Transparency in pricing and deadlines is the foundation of our client relationships." },
        { title: "Innovation", description: "We stay ahead of trends, blending traditional Moroccan craftsmanship with modern European aesthetics." }
      ]
    },
    storyPage: {
      heroTitle: "The Journey",
      heroSubtitle: "From 2010 to Today",
      timelineTitle: "Our Milestones",
      timeline: [
        { year: "2010", title: "Foundation", description: "Established in Agadir as a small family-run joinery workshop specializing in custom furniture." },
        { year: "2015", title: "Expansion", description: "Expanded operations to include full-scale construction and renovation services, covering the Souss-Massa region." },
        { year: "2019", title: "Innovation", description: "Integrated modern 3D design technologies and partnered with European material suppliers for premium finishes." },
        { year: "2024", title: "National Reach", description: "Now serving clients across Morocco, recognized as a leader in luxury interior development." }
      ],
      founderTitle: "Founder's Philosophy",
      founderQuote: "True luxury lies not in opulence, but in the seamless harmony of function and form. We build not just houses, but homes that tell a story.",
      craftsmanshipTitle: "The Art of Making",
      craftsmanshipText: "At MHJ WORKS, we believe that the details are not just details; they make the design. Our workshop combines traditional Moroccan artisanship with cutting-edge CNC technology to produce joinery that is both structurally sound and aesthetically breathtaking."
    },
    statsPage: {
      heroTitle: "Market Insights",
      heroSubtitle: "Trends & Evolution (2001-2019)",
      introTitle: "Understanding the Market",
      introText: "We track historical rental and construction data to help our clients make informed investment decisions. This data reflects the average rental values across major Moroccan regions.",
      filters: {
        region: "Select Region",
        type: "Property Type",
        metric: "Metric"
      },
      chartTitle: "Price Evolution (MAD)",
      insights: {
        growth: "Total Growth",
        peak: "Peak Value",
        average: "Average Value"
      }
    },
    servicesPage: {
      heroTitle: "Our Expertise",
      heroSubtitle: "Comprehensive Solutions",
      introTitle: "Mastery in Every Detail",
      introText: "From the initial structural framework to the final touch of joinery, we control every aspect of the process.",
      ctaTitle: "Ready to start your project?",
      ctaButton: "Get a Free Quote"
    },
    galleryPage: {
      title: "Portfolio",
      subtitle: "A Showcase of Excellence",
      categories: {
        all: "All Projects",
        residential: "Residential",
        commercial: "Commercial",
        kitchen: "Kitchens & Baths"
      }
    },
    contactPage: {
      heroTitle: "Get in Touch",
      heroSubtitle: "We are here to help",
      formTitle: "Send us a Message",
      infoTitle: "Contact Information",
      labels: {
        name: "Name",
        email: "Email",
        phone: "Phone",
        subject: "Subject",
        message: "Message"
      },
      placeholders: {
        name: "Your Name",
        email: "your@email.com",
        phone: "06 00 00 00 00",
        subject: "Project Inquiry",
        message: "Tell us about your project..."
      },
      submit: "Send Message",
      visitUs: "Visit Our Showroom"
    },
    services: {
      title: "Services & \n Benefits",
      subtitle: "We work on all types of projects, both new builds and renovations.",
      items: [
        { id: '1', title: "Interior Design - Renovation", description: "Complete transformation of residential spaces.", image: SHARED_IMAGES.service1 },
        { id: '2', title: "Professional Space Planning", description: "Optimized layouts for offices and commercial areas.", image: SHARED_IMAGES.service2 },
        { id: '3', title: "Kitchen Design", description: "Custom culinary spaces blending robustness and elegance.", image: SHARED_IMAGES.service3 },
        { id: '4', title: "Bathroom Design", description: "Modern, functional, and relaxing bathroom concepts.", image: SHARED_IMAGES.service4 },
        { id: '5', title: "Tiles & Flooring", description: "Expert installation of premium floor and wall coverings.", image: SHARED_IMAGES.service5 },
        { id: '6', title: "Air conditioning - Heating", description: "Climate control solutions for year-round comfort.", image: SHARED_IMAGES.service6 }
      ],
      seeMore: "See More Services"
    },
    gallery: {
      title: "Explore Our Proudly \n Collection",
      viewMore: "View More",
      items: [
        { title: "Mondrian Villa", image: SHARED_IMAGES.gallery1 },
        { title: "Brera Kitchen", image: SHARED_IMAGES.gallery2 },
        { title: "Nirnia Bath", image: SHARED_IMAGES.gallery3 },
        { title: "Alea Pro", image: SHARED_IMAGES.gallery4 },
        { title: "Artex Living", image: SHARED_IMAGES.gallery5 },
        { title: "Nirnia Suite", image: SHARED_IMAGES.gallery6 },
      ]
    },
    reviews: {
      title: "What our clients say",
      featured: "Featured Review",
      verified: "Verified on",
      metrics: {
        quality: "Quality of work",
        deadlines: "Meeting deadlines",
        cost: "Cost of work",
        contact: "Quality of contact"
      }
    },
    contact: {
      title: "Engage with Us in \n Conversation.",
      subtitle: "In a global world based on communication, a brand must look beyond its borders. We are ready to bring your vision to life.",
      phoneLabel: "Phone",
      addressLabel: "Address",
      formTitle: "Request a Free Consultation",
      sendButton: "Send Message",
      footer: {
        about: "About",
        customerService: "Customer Service",
        social: "Social Media",
        links: {
          story: "Our Story",
          locator: "Store Locator",
          sustainability: "Sustainability",
          careers: "Careers",
          prices: "Prices & Payments",
          shipping: "Shipping",
          returns: "Return Policy",
          terms: "Terms of Service"
        }
      }
    },
    gemini: {
      initialMessage: "Hello! I'm the MHJ Design Assistant. I can help you with renovation ideas, material choices, or questions about our services in Agadir.",
      placeholder: "Ask about kitchen styles...",
      title: "MHJ Design Assistant",
      subtitle: "Powered by Gemini"
    },
    testimonial: {
      author: "Maalam.ma",
      source: "Maalam.ma",
      date: "30/07/2025",
      rating: 5.0,
      verified: true,
      content: "This professional is recommended by Maalam.ma for his expertise and the quality of his services so that each client benefits from successful work, at the best price and in complete peace of mind."
    }
  },
  fr: {
    company: {
      name: "MHJ WORKS",
      subtitle: "Construction & Aménagement",
      phone: "06 61 11 15 92",
      address: "Hay Amzil, Bloc B, N° 97, Bensergao - Agadir",
      perimeter: "Tout le Maroc",
      description: "MHJ Travaux, basé à Agadir, est une entreprise spécialisée dans la construction et l'aménagement intérieur. Nous intervenons sur tous types de projets, neufs ou rénovation, avec une expertise reconnue dans les cuisines, dressings et salles de bains sur mesure. Notre spécialité : allier la robustesse de la construction à la menuiserie contemporaine pour créer des espaces fonctionnels, élégants et adaptés à vos besoins.",
      email: "contact@mhjworks.com"
    },
    nav: {
      home: "Accueil",
      presentation: "Présentation",
      services: "Services",
      gallery: "Galerie",
      projects: "Projets",
      contact: "Contact",
      stats: "Statistiques"
    },
    hero: {
      mainTitle: "Rénovation",
      cardText: "Créer des espaces qui harmonisent l'esthétique moderne avec une élégance intemporelle, nos designs intérieurs insufflent de la vie dans chaque pièce.",
      viewMore: "Voir Plus",
      circleText: "• Moderne • Minimaliste • Design"
    },
    about: {
      customInteriors: "Intérieurs Sur Mesure",
      modernMinimalist: "Moderne \n Minimaliste",
      expertise: "Expertise",
      galleryTitle: "Une galerie \n d'élégance",
      galleryText: "Meubles esthétiques et construction où chaque pièce raconte une histoire de style.",
      bestQuality: "Meilleure Qualité",
      artistryTitle: "Savourez l'art \n de vivre au quotidien",
      stats: {
        products: "Produits",
        projects: "Projets",
        customers: "Clients Satisfaits",
        rank: "Top 1 à Agadir"
      },
      elegance: "Élégance",
      timeless: "Intemporel",
      modernCharmTitle: "Style Moderne \n Charme Intemporel",
      aboutUs: "À Propos"
    },
    presentationPage: {
      title: "Notre Essence",
      subtitle: "Construire l'Héritage & la Confiance",
      storyTitle: "Notre Histoire",
      storyContent: "Fondée au cœur d'Agadir, MHJ WORKS a commencé avec une vision simple : combler le fossé entre une construction robuste et un design intérieur raffiné. Au fil des ans, nous sommes passés d'un atelier local à une entreprise de développement de premier plan servant des clients partout au Maroc.",
      visionTitle: "Notre Vision",
      visionContent: "Nous croyons que chaque espace a une âme. Notre mission est de libérer ce potentiel grâce à un design innovant et une intégrité structurelle. Qu'il s'agisse d'une villa de luxe ou d'un espace de travail moderne, nous abordons chaque projet comme un chef-d'œuvre unique.",
      valuesTitle: "Nos Valeurs Fondamentales",
      values: [
        { title: "Excellence", description: "Nous ne faisons aucun compromis sur la qualité. Chaque matériau est sélectionné avec soin." },
        { title: "Intégrité", description: "La transparence des prix et des délais est la base de nos relations clients." },
        { title: "Innovation", description: "Nous restons à l'avant-garde des tendances, alliant artisanat marocain traditionnel et esthétique européenne moderne." }
      ]
    },
    storyPage: {
      heroTitle: "Le Parcours",
      heroSubtitle: "De 2010 à Aujourd'hui",
      timelineTitle: "Nos Jalons",
      timeline: [
        { year: "2010", title: "Fondation", description: "Établi à Agadir en tant que petite menuiserie familiale spécialisée dans le mobilier sur mesure." },
        { year: "2015", title: "Expansion", description: "Extension des opérations pour inclure des services complets de construction et de rénovation dans la région Souss-Massa." },
        { year: "2019", title: "Innovation", description: "Intégration des technologies de conception 3D modernes et partenariat avec des fournisseurs européens pour des finitions haut de gamme." },
        { year: "2024", title: "Portée Nationale", description: "Nous servons désormais des clients partout au Maroc, reconnus comme un leader dans le développement d'intérieurs de luxe." }
      ],
      founderTitle: "Philosophie du Fondateur",
      founderQuote: "Le vrai luxe ne réside pas dans l'opulence, mais dans l'harmonie parfaite entre la fonction et la forme. Nous ne construisons pas seulement des maisons, mais des foyers qui racontent une histoire.",
      craftsmanshipTitle: "L'Art de Faire",
      craftsmanshipText: "Chez MHJ WORKS, nous croyons que les détails ne sont pas seulement des détails ; ils font le design. Notre atelier combine l'artisanat marocain traditionnel avec la technologie CNC de pointe pour produire une menuiserie à la fois structurellement solide et esthétiquement époustouflante."
    },
    statsPage: {
      heroTitle: "Aperçu du Marché",
      heroSubtitle: "Tendances & Évolution (2001-2019)",
      introTitle: "Comprendre le Marché",
      introText: "Nous suivons les données historiques de location et de construction pour aider nos clients à prendre des décisions d'investissement éclairées. Ces données reflètent les valeurs locatives moyennes dans les principales régions marocaines.",
      filters: {
        region: "Choisir la Région",
        type: "Type de Propriété",
        metric: "Métrique"
      },
      chartTitle: "Évolution des Prix (MAD)",
      insights: {
        growth: "Croissance Totale",
        peak: "Valeur Maximale",
        average: "Valeur Moyenne"
      }
    },
    servicesPage: {
      heroTitle: "Notre Expertise",
      heroSubtitle: "Solutions Complètes",
      introTitle: "Maîtrise de Chaque Détail",
      introText: "De la structure initiale à la touche finale de menuiserie, nous contrôlons chaque aspect du processus.",
      ctaTitle: "Prêt à démarrer votre projet ?",
      ctaButton: "Obtenir un Devis Gratuit"
    },
    galleryPage: {
      title: "Portfolio",
      subtitle: "Une Vitrine d'Excellence",
      categories: {
        all: "Tous les projets",
        residential: "Résidentiel",
        commercial: "Commercial",
        kitchen: "Cuisines & Salles de Bain"
      }
    },
    contactPage: {
      heroTitle: "Contactez-nous",
      heroSubtitle: "Nous sommes là pour vous aider",
      formTitle: "Envoyez-nous un message",
      infoTitle: "Informations de Contact",
      labels: {
        name: "Nom",
        email: "Email",
        phone: "Téléphone",
        subject: "Sujet",
        message: "Message"
      },
      placeholders: {
        name: "Votre Nom",
        email: "votre@email.com",
        phone: "06 00 00 00 00",
        subject: "Demande de projet",
        message: "Parlez-nous de votre projet..."
      },
      submit: "Envoyer le Message",
      visitUs: "Visitez Notre Showroom"
    },
    services: {
      title: "Services & \n Avantages",
      subtitle: "Nous travaillons sur tous types de projets, construction neuve et rénovation.",
      items: [
        { id: '1', title: "Architecture d'intérieur - Rénovation", description: "Transformation complète des espaces résidentiels.", image: SHARED_IMAGES.service1 },
        { id: '2', title: "Aménagement d'espaces professionnels", description: "Agencements optimisés pour bureaux et commerces.", image: SHARED_IMAGES.service2 },
        { id: '3', title: "Conception de Cuisine", description: "Espaces culinaires sur mesure alliant robustesse et élégance.", image: SHARED_IMAGES.service3 },
        { id: '4', title: "Conception de Salle de Bain", description: "Concepts de salles de bains modernes, fonctionnels et relaxants.", image: SHARED_IMAGES.service4 },
        { id: '5', title: "Carrelage & Revêtements", description: "Pose experte de revêtements de sol et muraux haut de gamme.", image: SHARED_IMAGES.service5 },
        { id: '6', title: "Climatisation - Chauffage", description: "Solutions de climatisation pour un confort toute l'année.", image: SHARED_IMAGES.service6 }
      ],
      seeMore: "Voir Plus de Services"
    },
    gallery: {
      title: "Découvrez Notre \n Collection",
      viewMore: "Voir Plus",
      items: [
        { title: "Villa Mondrian", image: SHARED_IMAGES.gallery1 },
        { title: "Cuisine Brera", image: SHARED_IMAGES.gallery2 },
        { title: "Salle de Bain Nirnia", image: SHARED_IMAGES.gallery3 },
        { title: "Alea Pro", image: SHARED_IMAGES.gallery4 },
        { title: "Salon Artex", image: SHARED_IMAGES.gallery5 },
        { title: "Suite Nirnia", image: SHARED_IMAGES.gallery6 },
      ]
    },
    reviews: {
      title: "Ce que disent nos clients",
      featured: "Avis en Vedette",
      verified: "Vérifié sur",
      metrics: {
        quality: "Qualité du travail",
        deadlines: "Respect des délais",
        cost: "Coût des travaux",
        contact: "Qualité du contact"
      }
    },
    contact: {
      title: "Engagez la Conversation \n avec Nous.",
      subtitle: "Dans un monde global basé sur la communication, une marque doit voir au-delà de ses frontières. Nous sommes prêts à donner vie à votre vision.",
      phoneLabel: "Téléphone",
      addressLabel: "Adresse",
      formTitle: "Demander une Consultation Gratuite",
      sendButton: "Envoyer le Message",
      footer: {
        about: "À Propos",
        customerService: "Service Client",
        social: "Réseaux Sociaux",
        links: {
          story: "Notre Histoire",
          locator: "Nos Agences",
          sustainability: "Durabilité",
          careers: "Carrières",
          prices: "Prix et Paiements",
          shipping: "Livraison",
          returns: "Politique de Retour",
          terms: "Conditions de Service"
        }
      }
    },
    gemini: {
      initialMessage: "Bonjour ! Je suis l'assistant design MHJ. Je peux vous aider avec des idées de rénovation, le choix des matériaux ou des questions sur nos services à Agadir.",
      placeholder: "Posez une question sur les cuisines...",
      title: "Assistant Design MHJ",
      subtitle: "Propulsé par Gemini"
    },
    testimonial: {
      author: "Maalam.ma",
      source: "Maalam.ma",
      date: "30/07/2025",
      rating: 5.0,
      verified: true,
      content: "Ce professionnel est recommandé par Maalam.ma pour son expertise et la qualité de ses prestations afin que chaque client profite de travaux réussis, au meilleur prix et en toute sérénité."
    }
  },
  ar: {
    company: {
      name: "MHJ WORKS",
      subtitle: "البناء والتطوير",
      phone: "06 61 11 15 92",
      address: "حي أمزيل، بلوك ب، رقم 97، بنسرقاو - أكادير",
      perimeter: "كل المغرب",
      description: "MHJ Travaux، ومقرها أكادير، هي شركة متخصصة في البناء والتصميم الداخلي. نعمل على جميع أنواع المشاريع، سواء البناء الجديد أو التجديد، مع خبرة معترف بها في المطابخ المخصصة، وغرف الملابس، والحمامات. تخصصنا: الجمع بين تقنيات البناء القوية والنجارة المعاصرة لإنشاء مساحات وظيفية وأنيقة مصممة لاحتياجاتك.",
      email: "contact@mhjworks.com"
    },
    nav: {
      home: "الرئيسية",
      presentation: "تقديم",
      services: "خدمات",
      gallery: "معرض الصور",
      projects: "مشاريع",
      contact: "اتصل بنا",
      stats: "إحصائيات السوق"
    },
    hero: {
      mainTitle: "تجديد",
      cardText: "نصنع مساحات تمزج بين الجماليات الحديثة والأناقة الخالدة، تصاميمنا الداخلية تبث الحياة في كل غرفة.",
      viewMore: "عرض المزيد",
      circleText: "• حديث • بسيط • تصميم"
    },
    about: {
      customInteriors: "ديكورات داخلية مخصصة",
      modernMinimalist: "حديث \n بسيط",
      expertise: "خبرة",
      galleryTitle: "إلى معرض \n من الأناقة",
      galleryText: "أثاث جمالي وبناء حيث تحكي كل قطعة قصة أسلوب.",
      bestQuality: "أفضل جودة",
      artistryTitle: "استمتع بفن \n العيش اليومي",
      stats: {
        products: "منتجات",
        projects: "مشاريع",
        customers: "عملاء راضون",
        rank: "الأول في أكادير"
      },
      elegance: "أناقة",
      timeless: "خالد",
      modernCharmTitle: "أسلوب حديث \n سحر خالد",
      aboutUs: "من نحن"
    },
    presentationPage: {
      title: "جوهرنا",
      subtitle: "بناء الإرث والثقة",
      storyTitle: "قصتنا",
      storyContent: "تأسست MHJ WORKS في قلب أكادير، وبدأت برؤية بسيطة: سد الفجوة بين البناء القوي والتصميم الداخلي الراقي. على مر السنين، تطورنا من ورشة عمل محلية إلى شركة تطوير رائدة تخدم العملاء في جميع أنحاء المغرب.",
      visionTitle: "رؤيتنا",
      visionContent: "نحن نؤمن بأن لكل مساحة روحاً. مهمتنا هي إطلاق العنان لتلك الإمكانات من خلال التصميم المبتكر والنزاهة الهيكلية. سواء كانت فيلا فاخرة أو مساحة عمل حديثة، نتعامل مع كل مشروع كتحفة فنية فريدة.",
      valuesTitle: "قيمنا الجوهرية",
      values: [
        { title: "التميز", description: "نحن لا نتنازل عن الجودة. يتم اختيار كل مادة بعناية." },
        { title: "النزاهة", description: "الشفافية في الأسعار والمواعيد النهائية هي أساس علاقاتنا مع العملاء." },
        { title: "الابتكار", description: "نبقى في طليعة الاتجاهات، ونمزج الحرف اليدوية المغربية التقليدية مع الجماليات الأوروبية الحديثة." }
      ]
    },
    storyPage: {
      heroTitle: "المسيرة",
      heroSubtitle: "من 2010 إلى اليوم",
      timelineTitle: "محطاتنا",
      timeline: [
        { year: "2010", title: "التأسيس", description: "تأسست في أكادير كورشة نجارة عائلية صغيرة متخصصة في الأثاث المخصص." },
        { year: "2015", title: "التوسع", description: "توسيع العمليات لتشمل خدمات البناء والتجديد الشاملة، وتغطية منطقة سوس ماسة." },
        { year: "2019", title: "الابتكار", description: "دمج تقنيات التصميم ثلاثي الأبعاد الحديثة والشراكة مع الموردين الأوروبيين للتشطيبات الفاخرة." },
        { year: "2024", title: "الوصول الوطني", description: "نخدم الآن العملاء في جميع أنحاء المغرب، ومعترف بنا كشركة رائدة في تطوير التصاميم الداخلية الفاخرة." }
      ],
      founderTitle: "فلسفة المؤسس",
      founderQuote: "الفخامة الحقيقية لا تكمن في البذخ، بل في الانسجام السلس بين الوظيفة والشكل. نحن لا نبني منازل فحسب، بل مساكن تحكي قصة.",
      craftsmanshipTitle: "فن الصنع",
      craftsmanshipText: "في MHJ WORKS، نؤمن بأن التفاصيل ليست مجرد تفاصيل؛ إنها تصنع التصميم. تجمع ورشتنا بين الحرف اليدوية المغربية التقليدية وتكنولوجيا CNC المتطورة لإنتاج نجارة قوية هيكلياً ومذهلة جمالياً."
    },
    statsPage: {
      heroTitle: "رؤى السوق",
      heroSubtitle: "الاتجاهات والتطور (2001-2019)",
      introTitle: "فهم السوق",
      introText: "نتتبع بيانات الإيجار والبناء التاريخية لمساعدة عملائنا على اتخاذ قرارات استثمارية مدروسة. تعكس هذه البيانات متوسط قيم الإيجار عبر المناطق المغربية الرئيسية.",
      filters: {
        region: "اختر المنطقة",
        type: "نوع العقار",
        metric: "المقياس"
      },
      chartTitle: "تطور الأسعار (درهم)",
      insights: {
        growth: "النمو الإجمالي",
        peak: "أعلى قيمة",
        average: "متوسط القيمة"
      }
    },
    servicesPage: {
      heroTitle: "خبراتنا",
      heroSubtitle: "حلول شاملة",
      introTitle: "إتقان في كل التفاصيل",
      introText: "من الهيكل الأولي إلى اللمسات الأخيرة للنجارة، نتحكم في كل جانب من جوانب العملية.",
      ctaTitle: "هل أنت مستعد لبدء مشروعك؟",
      ctaButton: "احصل على عرض مجاني"
    },
    galleryPage: {
      title: "محفظة الأعمال",
      subtitle: "معرض للتميز",
      categories: {
        all: "جميع المشاريع",
        residential: "سكني",
        commercial: "تجاري",
        kitchen: "مطابخ وحمامات"
      }
    },
    contactPage: {
      heroTitle: "تواصل معنا",
      heroSubtitle: "نحن هنا للمساعدة",
      formTitle: "أرسل لنا رسالة",
      infoTitle: "معلومات الاتصال",
      labels: {
        name: "الاسم",
        email: "البريد الإلكتروني",
        phone: "الهاتف",
        subject: "الموضوع",
        message: "الرسالة"
      },
      placeholders: {
        name: "اسمك",
        email: "email@example.com",
        phone: "06 00 00 00 00",
        subject: "استفسار عن مشروع",
        message: "أخبرنا عن مشروعك..."
      },
      submit: "إرسال الرسالة",
      visitUs: "قم بزيارة معرضنا"
    },
    services: {
      title: "خدمات & \n مزايا",
      subtitle: "نعمل على جميع أنواع المشاريع، سواء البناء الجديد أو التجديد.",
      items: [
        { id: '1', title: "تصميم داخلي - تجديد", description: "تحويل كامل للمساحات السكنية.", image: SHARED_IMAGES.service1 },
        { id: '2', title: "تخطيط المساحات المهنية", description: "تخطيطات محسنة للمكاتب والمساحات التجارية.", image: SHARED_IMAGES.service2 },
        { id: '3', title: "تصميم المطابخ", description: "مساحات طهي مخصصة تمزج بين المتانة والأناقة.", image: SHARED_IMAGES.service3 },
        { id: '4', title: "تصميم الحمامات", description: "مفاهيم حمامات حديثة وعملية ومريحة.", image: SHARED_IMAGES.service4 },
        { id: '5', title: "البلاط والأرضيات", description: "تركيب خبير لأغطية الأرضيات والجدران المتميزة.", image: SHARED_IMAGES.service5 },
        { id: '6', title: "تكييف الهواء - تدفئة", description: "حلول التحكم في المناخ لراحة طوال العام.", image: SHARED_IMAGES.service6 }
      ],
      seeMore: "شاهد المزيد من الخدمات"
    },
    gallery: {
      title: "اكتشف مجموعتنا \n الفاخرة",
      viewMore: "عرض المزيد",
      items: [
        { title: "فيلا موندريان", image: SHARED_IMAGES.gallery1 },
        { title: "مطبخ بريرا", image: SHARED_IMAGES.gallery2 },
        { title: "حمام نيرنيا", image: SHARED_IMAGES.gallery3 },
        { title: "أليا برو", image: SHARED_IMAGES.gallery4 },
        { title: "صالون أرتكس", image: SHARED_IMAGES.gallery5 },
        { title: "جناح نيرنيا", image: SHARED_IMAGES.gallery6 },
      ]
    },
    reviews: {
      title: "ماذا يقول عملاؤنا",
      featured: "مراجعة مميزة",
      verified: "تم التحقق في",
      metrics: {
        quality: "جودة العمل",
        deadlines: "احترام المواعيد",
        cost: "تكلفة العمل",
        contact: "جودة التواصل"
      }
    },
    contact: {
      title: "تواصل معنا \n وابدأ الحوار.",
      subtitle: "في عالم يعتمد على التواصل، يجب أن تنظر العلامة التجارية إلى ما وراء حدودها. نحن مستعدون لتحقيق رؤيتك.",
      phoneLabel: "هاتف",
      addressLabel: "عنوان",
      formTitle: "طلب استشارة مجانية",
      sendButton: "إرسال الرسالة",
      footer: {
        about: "من نحن",
        customerService: "خدمة العملاء",
        social: "وسائل التواصل",
        links: {
          story: "قصتنا",
          locator: "مواقعنا",
          sustainability: "الاستدامة",
          careers: "وظائف",
          prices: "الأسعار والدفع",
          shipping: "الشحن",
          returns: "سياسة الإرجاع",
          terms: "شروط الخدمة"
        }
      }
    },
    gemini: {
      initialMessage: "مرحباً! أنا مساعد التصميم MHJ. يمكنني مساعدتك في أفكار التجديد، واختيار المواد، أو الإجابة عن أسئلة حول خدماتنا في أكادير.",
      placeholder: "اسأل عن أنماط المطابخ...",
      title: "مساعد التصميم MHJ",
      subtitle: "مدعوم من Gemini"
    },
    testimonial: {
      author: "Maalam.ma",
      source: "Maalam.ma",
      date: "30/07/2025",
      rating: 5.0,
      verified: true,
      content: "يوصى بهذا المحترف من قبل Maalam.ma لخبرته وجودة خدماته حتى يستفيد كل عميل من عمل ناجح، بأفضل سعر وفي راحة تامة."
    }
  },
  ber: {
    company: {
      name: "ⵎⵀⵊ ⵡⵓⵔⴽⵙ",
      subtitle: "ⴰⵙⴽⵓ ⴷ ⵓⵙⴱⵓⵖⵍⵓ",
      phone: "06 61 11 15 92",
      address: "ⵀⴰⵢ ⴰⵎⵣⵉⵍ, ⴱⵍⵓⴽ ⴱ, ⵓⵟⵟⵓⵏ 97, ⴱⵏⵙⵔⴳⴰⵡ - ⴰⴳⴰⴷⵉⵔ",
      perimeter: "ⴰⵎⵔⵔⵓⴽ ⴰⴽⴽⵯ",
      description: "ⵎⵀⵊ ⵡⵓⵔⴽⵙ, ⵜⵍⵍⴰ ⴳ ⵓⴳⴰⴷⵉⵔ, ⵜⴳⴰ ⵜⴰⵎⵙⵙⵓⵔⵜ ⵉⵥⵍⵉⵏ ⴳ ⵓⵙⴽⵓ ⴷ ⵓⵙⵖⴰⵍ ⵏ ⵓⴳⵏⵙⵓ. ⴰⵔ ⵏⵙⵡⵓⵔⵉ ⵖⴼ ⴰⴽⴽⵯ ⵉⵙⵏⴼⴰⵔⵏ, ⴰⵙⴽⵓ ⴰⵎⴰⵢⵏⵓ ⴷ ⵓⵙⵎⴰⵢⵏⵓ, ⵙ ⵜⵎⵓⵣⴰⵢⵜ ⵉⵜⵜⵓⵢⴰⵙⵙⴰⵏⵏ ⴳ ⵜⴽⵓⵣⵉⵏⵉⵏ, ⵜⵉⵎⴰⵔⵉⵡⵉⵏ. ⵜⴰⵎⵓⵣⴰⵢⵜ ⵏⵏⵖ: ⴰⵙⵎⵓⵏ ⴳⵔ ⵜⵖⴰⵔⴰ ⵏ ⵓⵙⴽⵓ ⴷ ⵜⵏⵊⴰⵕⵜ ⵜⴰⵜⵔⴰⵔⵜ.",
      email: "contact@mhjworks.com"
    },
    nav: {
      home: "ⴰⵙⵏⵓⴱⴳ",
      presentation: "ⵜⴰⵙⵎⵏⵉⴷⵜ",
      services: "ⵉⵙⵡⵓⵔⵉⵏ",
      gallery: "ⴰⵙⴼⵙⵔ",
      projects: "ⵉⵙⵏⴼⴰⵔⵏ",
      contact: "ⴰⵏⵢⴰⵍⴽⴰⵎ",
      stats: "ⵉⵙⴼⴽⴰ ⵏ ⵓⴳⴰⴷⴰⵣ"
    },
    hero: {
      mainTitle: "ⴰⵙⵎⴰⵢⵏⵓ",
      cardText: "ⴰⵙⵏⵓⵍⴼⵓ ⵏ ⵜⵇⴰⵄⵉⵏ ⵉⵙⵎⵓⵏⵏ ⴳⵔ ⵜⴰⵣⵔⴰ ⵜⴰⵜⵔⴰⵔⵜ ⴷ ⵜⵖⴰⵔⴰ ⵜⴰⵎⴰⵢⵏⵓⵜ, ⴰⵙⵖⴰⵍ ⵏⵏⵖ ⴰⵔ ⵉⴼⴽⴰ ⵜⵓⴷⵔⵜ ⵉ ⴽⵓ ⵜⴰⴷⴷⴰⵔⵜ.",
      viewMore: "ⵥⵕ ⵓⴳⴳⴰⵔ",
      circleText: "• ⴰⵜⵔⴰⵔ • ⴰⴼⵙⵙⴰⵙ • ⴰⴷⵉⵣⴰⵢⵏ"
    },
    about: {
      customInteriors: "ⴰⴳⵏⵙⵓ ⵙ ⵓⵙⵖⴰⵍ",
      modernMinimalist: "ⴰⵜⵔⴰⵔ \n ⴰⴼⵙⵙⴰⵙ",
      expertise: "ⵜⴰⵎⵓⵣⴰⵢⵜ",
      galleryTitle: "ⵖⵔ ⵓⵙⴼⵙⵔ \n ⵏ ⵜⵖⴰⵔⴰ",
      galleryText: "ⴰⵙⴽⵓ ⴷ ⵓⵙⵖⴰⵍ ⴰⵜⵔⴰⵔ ⵏⵏⴰ ⵢⴰⴽⴽⴰⵏ ⵜⴰⵖⴰⵔⴰ ⵉ ⵓⵙⵡⵓⵔⵉ.",
      bestQuality: "ⵜⴰⵖⴰⵔⴰ ⵜⴰⵎⵓⴼⴰⵢⵜ",
      artistryTitle: "ⵙⵙⵓⵎⵎ ⵜⴰⵥⵓⵕⵉ \n ⵏ ⵜⵓⴷⵔⵜ",
      stats: {
        products: "ⵉⴼⴰⵔⵉⵙⵏ",
        projects: "ⵉⵙⵏⴼⴰⵔⵏ",
        customers: "ⵉⵎⵙⴰⵖⵏ",
        rank: "ⴰⵎⵣⵡⴰⵔⵓ ⴳ ⵓⴳⴰⴷⵉⵔ"
      },
      elegance: "ⵜⴰⵖⴰⵔⴰ",
      timeless: "ⴰⴱⴰⴷⴰ",
      modernCharmTitle: "ⴰⵎⴰⵢⵏⵓ \n ⵉⵣⴳⴰⵏ",
      aboutUs: "ⴼⵍⵍⴰⵏⵖ"
    },
    presentationPage: {
      title: "ⵜⴰⵢⴰⴼⵓⵜ ⵏⵏⵖ",
      subtitle: "ⴰⵙⴽⵓ ⵏ ⵜⵖⴰⵔⴰ ⴷ ⵜⴼⵍⵍⵙⵜ",
      storyTitle: "ⵜⴰⵏⴼⵓⵙⵜ ⵏⵏⵖ",
      storyContent: "ⵜⴱⴷⴰ MHJ WORKS ⴳ ⵓⴳⴰⴷⵉⵔ ⵙ ⵜⴰⵏⴰⵢⵜ ⵜⴰⴼⵙⵙⴰⵙⵜ: ⴰⵙⵎⵓⵏ ⴳⵔ ⵓⵙⴽⵓ ⵉⵚⵃⴰⵏ ⴷ ⵓⵙⵖⴰⵍ ⴰⴼⴰⵍⴽⴰⵢ. ⴰⵔ ⵏⵙⵡⵓⵔⵉ ⴱⴰⵛ ⴰⴷ ⵏⴳ ⴰⵎⵣⵡⴰⵔⵓ ⴳ ⵍⵎⵖⵔⵉⴱ.",
      visionTitle: "ⵜⴰⵏⴰⵢⵜ ⵏⵏⵖ",
      visionContent: "ⵏⵓⵎⵏ ⵎⴰⵙ ⴽⵓ ⵜⴰⴷⴷⴰⵔⵜ ⴷⴰⵔⵙ ⵔⵔⵓⵃ. ⵜⴰⵡⵓⵔⵉ ⵏⵏⵖ ⴰⴷ ⵏⵙⴱⵓⵖⵍⵓ ⵜⴰⴷⴷⴰⵔⵜ ⵏⵏⵓⵏ ⵙ ⵓⵙⵖⴰⵍ ⴰⵎⴰⵢⵏⵓ.",
      valuesTitle: "ⴰⵜⵉⴳⵏ ⵏⵏⵖ",
      values: [
        { title: "ⵜⴰⵖⴰⵔⴰ", description: "ⵓⵔ ⴰⵔ ⵏⵜⵜⵙⴰⵎⴰⵃ ⴳ ⵜⵖⴰⵔⴰ." },
        { title: "ⵜⵉⴼⵍⵍⵙⵜ", description: "ⴰⵡⵇⵇⵔ ⵏ ⵡⴰⵜⵉⴳⵏ ⴷ ⵉⵣⵎⴰⵣ." },
        { title: "ⴰⵙⵏⵓⵍⴼⵓ", description: "ⴰⵔ ⵏⵙⵎⵓⵏ ⴳⵔ ⵜⴰⵇⴱⵓⵔⵜ ⴷ ⵜⴰⵜⵔⴰⵔⵜ." }
      ]
    },
    storyPage: {
      heroTitle: "ⴰⵖⴰⵔⴰⵙ",
      heroSubtitle: "ⵙⴳ 2010 ⴰⵔ ⴰⵙⵙⴰ",
      timelineTitle: "ⵉⵣⵎⴰⵣ ⵏⵏⵖ",
      timeline: [
        { year: "2010", title: "ⴰⵙⴱⴷⴷⵉ", description: "ⵜⴱⴷⴰ ⴳ ⵓⴳⴰⴷⵉⵔ ⵣⵓⵏ ⴷ ⵜⴰⵏⵊⴰⵕⵜ ⵜⴰⵎⵥⵢⴰⵏⵜ." },
        { year: "2015", title: "ⴰⵙⴱⵓⵖⵍⵓ", description: "ⴰⵙⵖⵍ ⵏ ⵜⵡⵓⵔⵉⵡⵉⵏ ⵏ ⵓⵙⴽⵓ ⴷ ⵓⵙⵎⴰⵢⵏⵓ ⴳ ⵙⵓⵙ ⵎⴰⵙⵙⴰ." },
        { year: "2019", title: "ⴰⵙⵏⵓⵍⴼⵓ", description: "ⴰⵙⴽⵛⵎ ⵏ ⵜⴻⵜⵉⴽⵏⵓⵍⵓⵊⵉⵜ ⵏ 3D ⴷ ⵓⵎⵢⴰⵡⴰⴹ ⴷ ⵉⵎⵙⴽⴰⵔⵏ ⵏ ⵓⵕⵓⴱⴱⴰ." },
        { year: "2024", title: "ⴰⵎⵔⵔⵓⴽ ⴰⴽⴽⵯ", description: "ⴰⵔ ⵏⵙⵡⵓⵔⵉ ⵖⴼ ⴰⴽⴽⵯ ⴰⵎⵔⵔⵓⴽ, ⵏⴳⴰ ⵉⵎⵣⵡⵓⵔⴰ ⴳ ⵓⵙⵖⴰⵍ ⵏ ⵜⵖⴰⵔⴰ." }
      ],
      founderTitle: "ⵜⴰⴼⵍⵙⴰⴼⵜ",
      founderQuote: "ⵜⴰⵖⴰⵔⴰ ⵜⴰⵎⴰⵢⵏⵓⵜ ⵜⵍⵍⴰ ⴳ ⵓⵎⵢⴰⵡⴰⴹ ⴳⵔ ⵜⵡⵓⵔⵉ ⴷ ⵓⴼⵓⵍⴽⵉ. ⵓⵔ ⴰⵔ ⵏⴱⵏⵏⵓ ⵖⴰⵙ ⵜⵉⴷⴷⴰⵔ, ⴰⵔ ⵏⴱⵏⵏⵓ ⵜⵉⵏⴼⵓⵙⵉⵏ.",
      craftsmanshipTitle: "ⵜⴰⵥⵓⵕⵉ ⵏ ⵜⵡⵓⵔⵉ",
      craftsmanshipText: "ⴳ MHJ WORKS, ⵏⵓⵎⵏ ⵎⴰⵙ ⵜⵉⴼⵔⴰⵢ ⴳⴰⵏⵜ ⴰⴷⵉⵣⴰⵢⵏ. ⵜⴰⵏⵊⴰⵕⵜ ⵏⵏⵖ ⵜⵙⵎⵓⵏ ⴳⵔ ⵜⴰⵇⴱⵓⵔⵜ ⴷ ⵜⴰⵜⵔⴰⵔⵜ."
    },
    statsPage: {
      heroTitle: "ⵜⵉⵥⵕⵉⵡⵉⵏ ⵏ ⵓⴳⴰⴷⴰⵣ",
      heroSubtitle: "ⴰⵙⴱⵓⵖⵍⵓ (2001-2019)",
      introTitle: "ⴰⵙⵙⴼⵔⵓ ⵏ ⵓⴳⴰⴷⴰⵣ",
      introText: "ⴰⵔ ⵏⵜⵜⴰⴳⴳⵯⴰ ⵉⵙⴼⴽⴰ ⵏ ⵓⴽⵔⴰ ⴷ ⵓⵙⴽⵓ ⴱⴰⵛ ⴰⴷ ⵏⴰⵡⵙ ⵉ ⵉⵎⵙⴰⵖⵏ ⵏⵏⵖ.",
      filters: {
        region: "ⴼⵔⵏ ⵜⴰⵎⵏⴰⴹⵜ",
        type: "ⴰⵏⴰⵡ ⵏ ⵜⴰⴷⴷⴰⵔⵜ",
        metric: "ⴰⵙⵖⴰⵍ"
      },
      chartTitle: "ⴰⵙⴱⵓⵖⵍⵓ ⵏ ⵡⴰⵜⵉⴳⵏ (MAD)",
      insights: {
        growth: "ⴰⵙⴱⵓⵖⵍⵓ ⴰⵖⵔⵓⴷ",
        peak: "ⴰⵜⵉⴳ ⴰⵎⴰⵜⵜⵓⵢ",
        average: "ⴰⵜⵉⴳ ⴰⵏⴰⵎⵎⴰⵙ"
      }
    },
    servicesPage: {
      heroTitle: "ⵜⴰⵎⵓⵣⴰⵢⵜ ⵏⵏⵖ",
      heroSubtitle: "ⵜⵉⴼⵔⴰⵢ ⵜⵉⵎⴰⵜⴰⵢⵉⵏ",
      introTitle: "ⵜⴰⵎⵓⵣⴰⵢⵜ ⴳ ⴽⵓ ⵜⴰⴼⵔⴽⴰ",
      introText: "ⵙⴳ ⵓⵙⴽⵓ ⴰⵎⵣⵡⴰⵔⵓ ⴰⵔ ⵜⴰⵏⵊⴰⵕⵜ ⵜⴰⵏⴳⴳⴰⵔⵓⵜ, ⴰⵔ ⵏⵜⵜⴰⴳⴳⵯⴰ ⵅⴼ ⴽⵓ ⵜⴰⴼⵔⴽⴰ.",
      ctaTitle: "ⵉⵙ ⵜⵓⵊⴷⴷ ⵉ ⵓⵙⵏⴼⴰⵔ ⵏⵏⴽ؟",
      ctaButton: "ⵙⵙⵓⵜⵔ ⵜⴰⵙⵎⵏⵉⴷⵜ ⴱⴰⵟⵍ"
    },
    galleryPage: {
      title: "ⴰⵙⴼⵙⵔ ⵏ ⵜⵡⵓⵔⵉⵡⵉⵏ",
      subtitle: "ⴰⵙⴼⵙⵔ ⵏ ⵜⵖⴰⵔⴰ",
      categories: {
        all: "ⴰⴽⴽⵯ ⵉⵙⵏⴼⴰⵔⵏ",
        residential: "ⵜⴰⵣⴷⴷⵓⵖⵜ",
        commercial: "ⵜⴰⵙⴱⴱⴰⴱⵜ",
        kitchen: "ⵜⵉⴽⵓⵣⵉⵏⵉⵏ"
      }
    },
    contactPage: {
      heroTitle: "ⵙⴰⵡⵍ ⴷⵉⴷⵏⵖ",
      heroSubtitle: "ⵏⵓⵊⴷ ⴰⴷ ⴰⵡⵏ ⵏⴰⵡⵙ",
      formTitle: "ⴰⵣⵏ ⵜⴰⴱⵔⴰⵜ",
      infoTitle: "ⵓⵎⵍⴰⵏ ⵏ ⵓⵏⵢⴰⵍⴽⴰⵎ",
      labels: {
        name: "ⵉⵙⵎ",
        email: "ⵉⵎⴰⵢⵍ",
        phone: "ⵜⵉⵍⵉⴼⵓⵏ",
        subject: "ⴰⵙⵏⵜⵍ",
        message: "ⵜⴰⴱⵔⴰⵜ"
      },
      placeholders: {
        name: "ⵉⵙⵎ ⵏⵏⴽ",
        email: "email@example.com",
        phone: "06 00 00 00 00",
        subject: "ⴰⵙⵇⵙⵉ ⵅⴼ ⵓⵙⵏⴼⴰⵔ",
        message: "ⵉⵏⵉ ⴰⵖ ⵅⴼ ⵓⵙⵏⴼⴰⵔ ⵏⵏⴽ..."
      },
      submit: "ⴰⵣⵏ ⵜⴰⴱⵔⴰⵜ",
      visitUs: "ⵔⵣⴼ ⴰⵏⵙⴰ ⵏⵏⵖ"
    },
    services: {
      title: "ⵉⵙⵡⵓⵔⵉⵏ & \n ⵉⵎⴰⵥⵍⵏ",
      subtitle: "ⵏⵙⵡⵓⵔⵉ ⵖⴼ ⴰⴽⴽⵯ ⵉⵙⵏⴼⴰⵔⵏ, ⴰⵙⴽⵓ ⴰⵎⴰⵢⵏⵓ ⴷ ⵓⵙⵎⴰⵢⵏⵓ.",
      items: [
        { id: '1', title: "ⴰⵙⵖⴰⵍ ⵏ ⵓⴳⵏⵙⵓ - ⴰⵙⵎⴰⵢⵏⵓ", description: "ⴰⵙⵎⴰⵢⵏⵓ ⵏ ⵜⵣⴷⴷⵓⵖⵜ.", image: SHARED_IMAGES.service1 },
        { id: '2', title: "ⴰⵙⵖⴰⵍ ⵏ ⵜⵇⴰⵄⵉⵏ ⵜⵉⵎⵓⵣⴰⵢⵉⵏ", description: "ⴰⵙⵖⴰⵍ ⵏ ⵍⴱⵉⵔⵓⵢⴰⵜ ⴷ ⵜⵇⴰⵄⵉⵏ ⵏ ⵜⵙⴱⴱⴰⴱⵜ.", image: SHARED_IMAGES.service2 },
        { id: '3', title: "ⴰⵙⵖⴰⵍ ⵏ ⵜⴽⵓⵣⵉⵏⵜ", description: "ⵜⵉⴽⵓⵣⵉⵏⵉⵏ ⵙ ⵓⵙⵖⴰⵍ ⴷ ⵜⵖⴰⵔⴰ.", image: SHARED_IMAGES.service3 },
        { id: '4', title: "ⴰⵙⵖⴰⵍ ⵏ ⵜⵎⴰⵔⵉⵡⵉⵏ", description: "ⵜⵉⵎⴰⵔⵉⵡⵉⵏ ⵜⵉⵜⵔⴰⵔⵉⵏ.", image: SHARED_IMAGES.service4 },
        { id: '5', title: "ⵥⵍⵍⵉⵊ ⴷ ⵓⵙⴱⵍⵖ", description: "ⴰⵙⵔⵓⵙ ⵏ ⵥⵍⵍⵉⵊ ⴷ ⵓⵙⴱⵍⵖ ⵏ ⵡⴰⴽⴰⵍ ⴷ ⵉⵖⵓⵔⴱⴰⵏ.", image: SHARED_IMAGES.service5 },
        { id: '6', title: "ⴰⵙⴼⴰⴹ - ⴰⵙⵔⵖ", description: "ⴰⵙⴼⴰⴹ ⴷ ⵓⵙⵔⵖ ⵉ ⵓⵙⴳⴳⵯⴰⵙ ⴰⴽⴽⵯ.", image: SHARED_IMAGES.service6 }
      ],
      seeMore: "ⵥⵕ ⵓⴳⴳⴰⵔ ⵏ ⵉⵙⵡⵓⵔⵉⵏ"
    },
    gallery: {
      title: "ⵙⵙⵏ ⵜⴰⵙⴳⵓⵏⵜ \n ⵏⵏⵖ",
      viewMore: "ⵥⵕ ⵓⴳⴳⴰⵔ",
      items: [
        { title: "ⴼⵉⵍⵍⴰ ⵎⵓⵏⴷⵔⵢⴰⵏ", image: SHARED_IMAGES.gallery1 },
        { title: "ⵜⴰⴽⵓⵣⵉⵏⵜ ⴱⵔⵉⵔⴰ", image: SHARED_IMAGES.gallery2 },
        { title: "ⵜⴰⵎⴰⵔⵉⵡⵜ ⵏⵉⵔⵏⵢⴰ", image: SHARED_IMAGES.gallery3 },
        { title: "ⴰⵍⵢⴰ ⴱⵕⵓ", image: SHARED_IMAGES.gallery4 },
        { title: "ⴰⵔⵜⵉⴽⵙ", image: SHARED_IMAGES.gallery5 },
        { title: "ⵏⵉⵔⵏⵢⴰ", image: SHARED_IMAGES.gallery6 },
      ]
    },
    reviews: {
      title: "ⴰⵢⵏⵏⴰ ⵜⵜⵉⵏⵉⵏ ⵉⵎⵙⴰⵖⵏ",
      featured: "ⵜⴰⵏⴰⵢⵜ ⵉⴼⵓⵍⴽⵉⵏ",
      verified: "ⵉⵜⵜⵓⵙⵖⵣⵏ ⴳ",
      metrics: {
        quality: "ⵜⴰⵖⴰⵔⴰ ⵏ ⵓⵙⵡⵓⵔⵉ",
        deadlines: "ⴰⵡⵇⵇⵔ ⵏ ⵉⵣⵎⴰⵣ",
        cost: "ⴰⵜⵉⴳ",
        contact: "ⴰⵎⵢⴰⵡⴰⴹ"
      }
    },
    contact: {
      title: "ⵙⴰⵡⵍ \n ⴷⵉⴷⵏⵖ.",
      subtitle: "ⵏⵓⵊⴷ ⴰⴷ ⵏⵙⴽⵔ ⵜⵉⵔⵔⴰ ⵏⵏⴽ ⴳ ⵓⵎⴰⴹⴰⵍ ⴰⵎⴰⴹⵍⴰⵏ.",
      phoneLabel: "ⵜⵉⵍⵉⴼⵓⵏ",
      addressLabel: "ⴰⵏⵙⴰ",
      formTitle: "ⵙⵙⵓⵜⵔ ⵜⴰⵙⵎⵏⵉⴷⵜ ⴱⴰⵟⵍ",
      sendButton: "ⴰⵣⵏ ⵜⴰⴱⵔⴰⵜ",
      footer: {
        about: "ⴼⵍⵍⴰⵏⵖ",
        customerService: "ⴰⵙⵡⵓⵔⵉ ⵏ ⵉⵎⵙⴰⵖⵏ",
        social: "ⴰⵏⵢⴰⵍⴽⴰⵎ",
        links: {
          story: "ⵜⴰⵏⴼⵓⵙⵜ ⵏⵏⵖ",
          locator: "ⴰⵏⵙⴰ ⵏⵏⵖ",
          sustainability: "ⵜⴰⴷⵓⵙⵉ",
          careers: "ⵜⵉⵡⵓⵔⵉⵡⵉⵏ",
          prices: "ⴰⵜⵉⴳⵏ",
          shipping: "ⴰⵙⵉⴼⴹ",
          returns: "ⴰⵙⵔⵔⵓⵙ",
          terms: "ⵜⵉⴼⴰⴷⵉⵡⵉⵏ"
        }
      }
    },
    gemini: {
      initialMessage: "ⴰⵣⵓⵍ! ⵏⴽⴽⵉ ⴷ ⴰⵎⴰⵡⴰⵙ ⵏ ⵓⵙⵖⴰⵍ MHJ. ⵎⴰⵎⴽ ⵙ ⵔⴰⴷ ⴰⵡⵏ ⴰⵡⵙⵖ?",
      placeholder: "ⵙⵇⵙⴰ ⴼ ⵜⴽⵓⵣⵉⵏⵜ...",
      title: "ⴰⵎⴰⵡⴰⵙ MHJ",
      subtitle: "ⵙ Gemini"
    },
    testimonial: {
      author: "Maalam.ma",
      source: "Maalam.ma",
      date: "30/07/2025",
      rating: 5.0,
      verified: true,
      content: "ⴰⵏⵙⵎⴰⵙⵙⵓ ⴰⴷ ⵉⵜⵜⵓⵙⵎⴰⵍ ⵙⵖⵓⵔ Maalam.ma ⵅⴼ ⵜⵎⵓⵣⴰⵢⵜ ⵏⵏⵙ ⴷ ⵜⵖⴰⵔⴰ ⵏ ⵉⵙⵡⵓⵔⵉⵏ ⵏⵏⵙ."
    }
  }
};
