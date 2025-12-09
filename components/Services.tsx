import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Section } from '../types';
import { useNavigate } from 'react-router-dom';

const Services: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <section id={Section.SERVICES} className="py-20 px-6 bg-white">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 border-b border-gray-100 pb-8 text-start">
          <h2 className="font-serif text-4xl md:text-5xl text-mhj-dark whitespace-pre-line">
            {t.services.title}
          </h2>
          <p className="text-sm md:max-w-xs text-gray-500 mt-6 md:mt-0">
             {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
           {t.services.items.slice(0,3).map((service, idx) => (
             <div key={service.id} className="group cursor-pointer text-start" onClick={() => { navigate('/services'); window.scrollTo(0,0); }}>
               <div className="overflow-hidden rounded-2xl mb-6 aspect-[4/3]">
                 <img 
                   src={service.image} 
                   alt={service.title} 
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                 />
               </div>
               <div className="flex items-baseline gap-4 mb-2">
                 <span className="text-xs font-bold text-gray-300">0{idx + 1}</span>
                 <h3 className="font-serif text-2xl text-mhj-dark group-hover:text-mhj-taupe transition-colors">
                   {service.title}
                 </h3>
               </div>
               <p className="text-sm text-gray-500 ps-8 border-s border-gray-200 ms-1">
                 {service.description}
               </p>
             </div>
           ))}
        </div>
        
        <div className="mt-16 text-center">
           <button 
             onClick={() => { navigate('/services'); window.scrollTo(0,0); }}
             className="text-xs uppercase tracking-widest border-b border-black pb-1 hover:text-mhj-taupe hover:border-mhj-taupe transition-colors"
           >
             {t.services.seeMore}
           </button>
        </div>
      </div>
    </section>
  );
};

export default Services;