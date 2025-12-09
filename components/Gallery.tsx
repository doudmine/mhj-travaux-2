
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Section } from '../types';
import { useNavigate } from 'react-router-dom';

const Gallery: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const items = t.gallery.items;
  const navigate = useNavigate();
  
  // Helper to handle arrow rotation
  const arrowClass = isRTL ? "rotate-135" : "-rotate-45";

  const handleViewMore = () => {
      navigate('/gallery');
      window.scrollTo(0, 0);
  };

  return (
    <section id={Section.GALLERY} className="py-24 px-6 bg-mhj-beige">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex justify-between items-end mb-12 text-start">
          <h2 className="font-serif text-5xl md:text-6xl text-mhj-dark leading-tight whitespace-pre-line">
            {t.gallery.title}
          </h2>
          <button onClick={handleViewMore} className="hidden md:flex items-center gap-3 bg-black text-white px-6 py-3 rounded-full text-[10px] uppercase tracking-widest hover:bg-mhj-taupe transition-colors">
            <span>{t.gallery.viewMore}</span>
            <span className="rtl:-scale-x-100">&rarr;</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[900px]">
            
            {/* Column 1 */}
            <div className="flex flex-col gap-6 h-full">
               <div className="flex-[1.5] rounded-3xl overflow-hidden relative group cursor-pointer" onClick={handleViewMore}>
                  <img src={items[0].image} alt={items[0].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
                  <div className="absolute bottom-6 start-6 text-white z-10">
                     <p className="font-serif text-xl">{items[0].title}</p>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
                  <div className="absolute bottom-6 end-6 bg-white/20 backdrop-blur-md p-2 rounded-full">
                     <svg className={`w-4 h-4 text-white transform ${arrowClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </div>
               </div>
               <div className="flex-[1] rounded-3xl overflow-hidden relative group cursor-pointer" onClick={handleViewMore}>
                  <img src={items[1].image} alt={items[1].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
                  <div className="absolute bottom-6 start-6 text-white z-10">
                     <p className="font-serif text-xl">{items[1].title}</p>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
                  <div className="absolute bottom-6 end-6 bg-white/20 backdrop-blur-md p-2 rounded-full">
                     <svg className={`w-4 h-4 text-white transform ${arrowClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </div>
               </div>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-6 h-full pt-12 md:pt-0">
               <div className="flex-[1] bg-mhj-dark rounded-3xl overflow-hidden relative group flex items-end p-6 cursor-pointer" onClick={handleViewMore}>
                  <img src={items[2].image} alt={items[2].title} className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"/>
                  <div className="relative z-10 w-full flex justify-between items-end">
                     <p className="font-serif text-xl text-white">{items[2].title}</p>
                     <div className="bg-white/20 backdrop-blur-md p-2 rounded-full rtl:rotate-180">
                        <svg className={`w-4 h-4 text-white transform ${arrowClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                     </div>
                  </div>
               </div>
               <div className="flex-[1] rounded-3xl overflow-hidden relative group cursor-pointer" onClick={handleViewMore}>
                  <img src={items[3].image} alt={items[3].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
                  <div className="absolute bottom-6 start-6 text-white z-10">
                     <p className="font-serif text-xl">{items[3].title}</p>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
                  <div className="absolute bottom-6 end-6 bg-white/20 backdrop-blur-md p-2 rounded-full">
                     <svg className={`w-4 h-4 text-white transform ${arrowClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </div>
               </div>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-6 h-full">
               <div className="flex-[1] rounded-3xl overflow-hidden relative group cursor-pointer" onClick={handleViewMore}>
                  <img src={items[4].image} alt={items[4].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
                  <div className="absolute bottom-6 start-6 text-white z-10">
                     <p className="font-serif text-xl">{items[4].title}</p>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
                  <div className="absolute bottom-6 end-6 bg-white/20 backdrop-blur-md p-2 rounded-full">
                     <svg className={`w-4 h-4 text-white transform ${arrowClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </div>
               </div>
               <div className="flex-[1.5] rounded-3xl overflow-hidden relative group cursor-pointer" onClick={handleViewMore}>
                  <img src={items[5].image} alt={items[5].title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
                  <div className="absolute bottom-6 start-6 text-white z-10">
                     <p className="font-serif text-xl">{items[5].title}</p>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60"></div>
                  <div className="absolute bottom-6 end-6 bg-white/20 backdrop-blur-md p-2 rounded-full">
                     <svg className={`w-4 h-4 text-white transform ${arrowClass}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                  </div>
               </div>
            </div>

        </div>
      </div>
    </section>
  );
};

export default Gallery;
