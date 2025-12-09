
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Section } from '../types';
import { useNavigate } from 'react-router-dom';

const Hero: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <section id={Section.HOME} className="relative w-full bg-mhj-beige pt-20 md:pt-24 px-4 md:px-6 pb-6 min-h-screen flex flex-col">
      
      {/* Hero Content Wrapper - Matches inner page style */}
      <div className="relative w-full flex-1 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-sm">
         
         {/* Background Image */}
         <img 
           src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2000&auto=format&fit=crop" 
           alt="MHJ WORKS Interior" 
           className="absolute inset-0 w-full h-full object-cover transform scale-105"
         />
         <div className="absolute inset-0 bg-black/20"></div>

         {/* Center Big Text */}
         <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <h1 className="font-sans font-bold text-white text-[12vw] md:text-[15vw] leading-none tracking-tighter opacity-90 mix-blend-overlay text-center">
              {t.hero.mainTitle}
            </h1>
         </div>

         {/* Floating Card Bottom Start */}
         <div className="absolute bottom-12 start-12 z-20 max-w-sm hidden md:block">
            <div className="bg-black/30 backdrop-blur-md p-6 rounded-2xl text-white border border-white/10 shadow-2xl text-start">
              <p className="text-xs font-light leading-relaxed mb-6 opacity-90">
                {t.hero.cardText}
              </p>
              <button 
                onClick={() => { navigate('/presentation'); window.scrollTo(0, 0); }}
                className="bg-mhj-dark text-white text-[10px] uppercase tracking-widest px-6 py-3 rounded-full hover:bg-white hover:text-black transition-colors duration-300 flex items-center gap-2"
              >
                <span>{t.hero.viewMore}</span>
                <span className="text-lg leading-none rtl:-scale-x-100">&rarr;</span>
              </button>
            </div>
         </div>

         {/* Circular Text Animation Bottom End */}
         <div className="absolute bottom-20 end-12 z-20 hidden lg:block">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <div className="absolute inset-0 animate-spin-slow">
                <svg viewBox="0 0 100 100" width="100%" height="100%">
                  <defs>
                    <path id="circle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                  </defs>
                  <text fontSize="10" fill="white">
                    <textPath xlinkHref="#circle" className="text-[10px] uppercase tracking-[0.2em]">
                       {t.hero.circleText}
                    </textPath>
                  </text>
                </svg>
              </div>
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
         </div>

      </div>

    </section>
  );
};

export default Hero;
