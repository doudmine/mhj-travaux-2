
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Section } from '../types';
import { useNavigate } from 'react-router-dom';

const About: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <section id={Section.ABOUT} className="py-20 px-6 bg-mhj-beige">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Grid Layout Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-24">
          
          {/* Left Big Image (Start side in RTL) */}
          <div className="lg:col-span-7 relative h-[500px] lg:h-[600px] group overflow-hidden rounded-3xl cursor-pointer" onClick={() => { navigate('/services'); window.scrollTo(0, 0); }}>
            <img 
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop" 
              alt="Modern Minimalist" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            <div className="absolute top-8 start-8 bg-white px-4 py-1.5 rounded-full border border-gray-200">
              <span className="text-[10px] uppercase tracking-widest text-mhj-dark font-medium">{t.about.customInteriors}</span>
            </div>
            <div className="absolute bottom-8 start-8">
              <h2 className="font-serif text-4xl md:text-5xl text-mhj-dark bg-white/80 backdrop-blur-sm px-4 py-2 rounded-lg inline-block whitespace-pre-line text-start">
                {t.about.modernMinimalist}
              </h2>
            </div>
          </div>

          {/* Right Column (End side in RTL) */}
          <div className="lg:col-span-5 flex flex-col gap-6 h-[600px]">
            
            {/* Top Card */}
            <div className="flex-1 bg-[#EBE7E0] rounded-3xl p-8 flex flex-col justify-center relative overflow-hidden group text-start cursor-pointer" onClick={() => { navigate('/gallery'); window.scrollTo(0, 0); }}>
              <div className="absolute top-8 start-8 border border-mhj-dark/20 px-3 py-1 rounded-full">
                 <span className="text-[10px] uppercase tracking-widest">{t.about.expertise}</span>
              </div>
              <h3 className="font-serif text-3xl md:text-4xl mt-8 mb-4 text-mhj-dark whitespace-pre-line">
                {t.about.galleryTitle}
              </h3>
              <p className="text-sm text-mhj-dark/60 max-w-xs">
                {t.about.galleryText}
              </p>
            </div>

            {/* Bottom Image Card */}
            <div className="h-64 relative rounded-3xl overflow-hidden group cursor-pointer" onClick={() => { navigate('/gallery'); window.scrollTo(0, 0); }}>
              <img 
                src="https://images.unsplash.com/photo-1618221381711-42ca8ab6e908?q=80&w=800&auto=format&fit=crop" 
                alt="Furniture" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
               <div className="absolute top-6 start-6 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                 <span className="text-[10px] uppercase tracking-widest text-white">{t.about.bestQuality}</span>
              </div>
              <div className="absolute bottom-6 start-6 text-start">
                 <p className="text-white text-lg font-serif leading-tight whitespace-pre-line">
                   {t.about.artistryTitle}
                 </p>
              </div>
              <div className="absolute bottom-6 end-6 bg-black text-white p-3 rounded-full transform hover:rotate-45 transition-transform duration-300 cursor-pointer rtl:rotate-90 rtl:hover:rotate-180">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="flex flex-wrap justify-around items-center border-b border-gray-200 pb-20 mb-20" dir="ltr">
          {[
            { val: "500+", label: t.about.stats.products },
            { val: "20+", label: t.about.stats.projects },
            { val: "50+", label: t.about.stats.customers },
            { val: "1st", label: t.about.stats.rank },
          ].map((item, i) => (
            <div key={i} className="text-center px-4 py-4">
              <h4 className="font-serif text-4xl md:text-5xl mb-2 text-mhj-dark">{item.val}</h4>
              <p className="text-xs uppercase tracking-widest text-gray-500">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Feature Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           <div className="h-[600px] rounded-3xl overflow-hidden relative cursor-pointer" onClick={() => { navigate('/story'); window.scrollTo(0, 0); }}>
             <img 
               src="https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop" 
               alt="Timeless Charm" 
               className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
             />
           </div>

           <div className="lg:ps-10 text-start">
             <div className="flex items-center gap-2 mb-6">
                <span className="text-xs uppercase tracking-widest text-mhj-dark font-bold">{t.about.elegance}</span>
                <span className="w-1 h-1 bg-black rounded-full"></span>
                <span className="text-xs uppercase tracking-widest text-mhj-dark font-bold">{t.about.timeless}</span>
             </div>
             <h2 className="font-serif text-5xl md:text-6xl leading-tight mb-8 text-mhj-dark whitespace-pre-line">
               {t.about.modernCharmTitle}
             </h2>
             <p className="text-mhj-dark/70 text-lg leading-relaxed mb-10 font-light">
               {t.company.description}
             </p>
             <button 
               onClick={() => { navigate('/story'); window.scrollTo(0, 0); }}
               className="bg-black text-white px-8 py-4 rounded-full text-xs uppercase tracking-widest hover:bg-mhj-taupe transition-colors flex items-center gap-2 inline-flex"
             >
               <span>{t.about.aboutUs}</span>
               <span className="rtl:-scale-x-100">&rarr;</span>
             </button>
           </div>
        </div>

      </div>
    </section>
  );
};

export default About;
