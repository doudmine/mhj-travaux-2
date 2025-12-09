
import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Contact from '../components/Contact';

// Reusing images from constants indirectly via local definition for simplicity in this demo
const GALLERY_ITEMS = [
  { id: 1, category: 'residential', image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1200&auto=format&fit=crop", title: "Mondrian Villa" },
  { id: 2, category: 'kitchen', image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop", title: "Brera Kitchen" },
  { id: 3, category: 'kitchen', image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop", title: "Nirnia Bath" },
  { id: 4, category: 'commercial', image: "https://images.unsplash.com/photo-1616137466211-f939a420be84?q=80&w=800&auto=format&fit=crop", title: "Alea Pro Office" },
  { id: 5, category: 'residential', image: "https://images.unsplash.com/photo-1618220179428-22790b461013?q=80&w=800&auto=format&fit=crop", title: "Artex Living" },
  { id: 6, category: 'residential', image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800&auto=format&fit=crop", title: "Nirnia Suite" },
  { id: 7, category: 'kitchen', image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1000&auto=format&fit=crop", title: "Modern Kitchen" },
  { id: 8, category: 'commercial', image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop", title: "Open Workspace" },
  { id: 9, category: 'residential', image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1000&auto=format&fit=crop", title: "Luxury Bath" },
];

const GalleryPage: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const [filter, setFilter] = useState('all');

  const filteredItems = filter === 'all' 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === filter);

  return (
    <div className="pt-20 bg-mhj-beige min-h-screen">
      
      {/* Hero */}
      <div className="relative h-[50vh] w-full px-6 mb-20">
         <div className="w-full h-full rounded-[3rem] overflow-hidden relative">
             <img 
               src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop" 
               alt="Gallery Hero" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
                <h1 className="font-serif text-5xl md:text-7xl mb-4">{t.galleryPage.title}</h1>
                <p className="text-sm md:text-lg tracking-widest uppercase font-light">{t.galleryPage.subtitle}</p>
             </div>
         </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 mb-32">
         
         {/* Filter Tabs */}
         <div className="flex flex-wrap justify-center gap-4 mb-16">
            {[
               { id: 'all', label: t.galleryPage.categories.all },
               { id: 'residential', label: t.galleryPage.categories.residential },
               { id: 'commercial', label: t.galleryPage.categories.commercial },
               { id: 'kitchen', label: t.galleryPage.categories.kitchen },
            ].map((cat) => (
               <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id)}
                  className={`px-6 py-3 rounded-full text-xs uppercase tracking-widest transition-all duration-300 ${
                     filter === cat.id 
                     ? 'bg-mhj-dark text-white shadow-lg transform scale-105' 
                     : 'bg-white text-gray-500 hover:bg-gray-100'
                  }`}
               >
                  {cat.label}
               </button>
            ))}
         </div>

         {/* Masonry Grid Layout (Simulated with Flex/Grid) */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, idx) => (
               <div 
                  key={item.id} 
                  className={`group relative overflow-hidden rounded-3xl cursor-pointer animate-fade-in-up`}
                  style={{ animationDelay: `${idx * 100}ms` }}
               >
                  <div className={`w-full relative ${idx % 2 === 0 ? 'h-[400px]' : 'h-[500px]'} overflow-hidden`}>
                     <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                     />
                     <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                     
                     <div className="absolute bottom-8 start-8 text-white transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <span className="text-[10px] uppercase tracking-widest mb-2 block">{item.category}</span>
                        <h3 className="font-serif text-2xl">{item.title}</h3>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </div>

      <Contact />
    </div>
  );
};

export default GalleryPage;
