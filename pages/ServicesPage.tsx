
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Contact from '../components/Contact';
import { useNavigate } from 'react-router-dom';

const ServicesPage: React.FC = () => {
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="pt-20 bg-mhj-beige min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full px-6 mb-20">
         <div className="w-full h-full rounded-[3rem] overflow-hidden relative">
             <img 
               src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop" 
               alt="Services Hero" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center text-white">
                <h1 className="font-serif text-5xl md:text-7xl mb-6">{t.servicesPage.heroTitle}</h1>
                <p className="text-sm md:text-lg tracking-widest uppercase font-light max-w-lg text-center leading-relaxed">
                  {t.servicesPage.heroSubtitle}
                </p>
             </div>
         </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6">
         
         {/* Intro Text */}
         <div className="text-center mb-24 max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl md:text-4xl text-mhj-dark mb-6">{t.servicesPage.introTitle}</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
               {t.servicesPage.introText}
            </p>
         </div>

         {/* Detailed Services List */}
         <div className="flex flex-col gap-32 mb-32">
            {t.services.items.map((item, idx) => (
              <div key={item.id} className={`flex flex-col lg:flex-row items-center gap-12 ${idx % 2 === 1 ? (isRTL ? '' : 'lg:flex-row-reverse') : (isRTL ? 'lg:flex-row-reverse' : '')}`}>
                 <div className="flex-1 w-full h-[400px] lg:h-[500px] rounded-3xl overflow-hidden relative group">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                 </div>
                 <div className="flex-1 text-start">
                    <span className="text-6xl font-serif text-gray-200 mb-4 block">0{idx + 1}</span>
                    <h3 className="font-serif text-3xl md:text-4xl text-mhj-dark mb-6">{item.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed mb-8">
                       {item.description}
                    </p>
                    <div className="h-px w-full bg-gray-200"></div>
                 </div>
              </div>
            ))}
         </div>

         {/* CTA Section */}
         <div className="bg-mhj-dark rounded-3xl p-12 md:p-20 text-center mb-32 relative overflow-hidden">
            <div className="relative z-10">
               <h2 className="font-serif text-4xl md:text-5xl text-white mb-8">{t.servicesPage.ctaTitle}</h2>
               <button 
                 onClick={() => { navigate('/contact'); window.scrollTo(0, 0); }}
                 className="bg-white text-mhj-dark px-8 py-4 rounded-full text-xs uppercase tracking-widest hover:bg-mhj-taupe hover:text-white transition-colors"
               >
                  {t.servicesPage.ctaButton}
               </button>
            </div>
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-mhj-taupe/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
         </div>

      </div>

      <Contact />
    </div>
  );
};

export default ServicesPage;
