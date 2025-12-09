
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Contact from '../components/Contact';

const StoryPage: React.FC = () => {
  const { t, isRTL } = useLanguage();

  return (
    <div className="pt-20 bg-mhj-beige min-h-screen">
      
      {/* Hero Section */}
      <div className="relative h-[50vh] w-full px-6 mb-24">
         <div className="w-full h-full rounded-[3rem] overflow-hidden relative">
             <img 
               src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2000&auto=format&fit=crop" 
               alt="Our Story" 
               className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
             />
             <div className="absolute inset-0 bg-mhj-dark/40 flex flex-col items-center justify-center text-white">
                <h1 className="font-serif text-5xl md:text-7xl mb-6">{t.storyPage.heroTitle}</h1>
                <p className="text-sm md:text-lg tracking-widest uppercase font-light">{t.storyPage.heroSubtitle}</p>
             </div>
         </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6">
         
         {/* Timeline Section */}
         <div className="mb-32">
            <div className="text-center mb-20">
               <span className="text-xs uppercase tracking-widest text-gray-500 mb-4 block">Since 2010</span>
               <h2 className="font-serif text-4xl md:text-5xl text-mhj-dark">{t.storyPage.timelineTitle}</h2>
            </div>

            <div className="relative border-l border-gray-200 dark:border-gray-700 ml-6 md:ml-12 rtl:mr-6 rtl:ml-0 rtl:border-r rtl:border-l-0">
               {t.storyPage.timeline.map((item, idx) => (
                  <div key={idx} className="mb-16 ml-8 rtl:mr-8 rtl:ml-0 relative group">
                     <span className="absolute -left-11 rtl:-right-11 top-1 flex items-center justify-center w-6 h-6 bg-mhj-beige rounded-full ring-8 ring-mhj-beige dark:ring-gray-900 dark:bg-blue-900">
                        <div className="w-2 h-2 bg-mhj-taupe rounded-full group-hover:scale-150 transition-transform"></div>
                     </span>
                     <div className="flex flex-col md:flex-row gap-4 md:gap-12 items-start">
                         <h3 className="font-serif text-3xl text-mhj-taupe">{item.year}</h3>
                         <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex-1 hover:shadow-md transition-shadow text-start w-full">
                            <h4 className="text-xl font-bold text-mhj-dark mb-3 font-serif">{item.title}</h4>
                            <p className="text-gray-500 leading-relaxed">{item.description}</p>
                         </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>

         {/* Founder Quote */}
         <div className="bg-mhj-dark text-white rounded-[3rem] p-12 md:p-24 text-center mb-32 relative overflow-hidden">
            <div className="relative z-10 max-w-3xl mx-auto">
               <div className="text-6xl text-mhj-taupe mb-6 opacity-50 font-serif">"</div>
               <h3 className="font-serif text-2xl md:text-4xl leading-relaxed mb-12">
                  {t.storyPage.founderQuote}
               </h3>
               <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-gray-500 rounded-full mb-4 overflow-hidden border-2 border-mhj-taupe">
                      <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop" alt="Founder" className="w-full h-full object-cover" />
                  </div>
                  <p className="text-xs uppercase tracking-widest opacity-70">{t.storyPage.founderTitle}</p>
               </div>
            </div>
            {/* Background texture */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>
         </div>

         {/* Craftsmanship Section */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
             <div className="text-start order-2 lg:order-1">
                <h2 className="font-serif text-4xl md:text-5xl text-mhj-dark mb-8">{t.storyPage.craftsmanshipTitle}</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                   {t.storyPage.craftsmanshipText}
                </p>
                <div className="flex gap-4">
                   <img src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=200&auto=format&fit=crop" className="w-24 h-24 rounded-2xl object-cover" alt="Detail 1" />
                   <img src="https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?q=80&w=200&auto=format&fit=crop" className="w-24 h-24 rounded-2xl object-cover" alt="Detail 2" />
                </div>
             </div>
             <div className="h-[600px] rounded-3xl overflow-hidden relative order-1 lg:order-2 group">
                <img 
                  src="https://images.unsplash.com/photo-1617103996702-96ff29b1c467?q=80&w=1000&auto=format&fit=crop" 
                  alt="Craftsmanship" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-8 start-8 bg-white/90 backdrop-blur px-6 py-3 rounded-full">
                   <span className="text-xs uppercase tracking-widest text-mhj-dark">Handmade in Agadir</span>
                </div>
             </div>
         </div>

      </div>

      <Contact />
    </div>
  );
};

export default StoryPage;
