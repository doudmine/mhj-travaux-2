import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Contact from '../components/Contact';

const Presentation: React.FC = () => {
  const { t, isRTL } = useLanguage();

  return (
    <div className="pt-20 bg-mhj-beige min-h-screen">
      {/* Inner Hero */}
      <div className="relative h-[50vh] w-full px-6 mb-20">
         <div className="w-full h-full rounded-[3rem] overflow-hidden relative">
             <img 
               src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2000&auto=format&fit=crop" 
               alt="Presentation Hero" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                 <div className="text-center text-white">
                    <h1 className="font-serif text-5xl md:text-7xl mb-4">{t.presentationPage.title}</h1>
                    <p className="text-sm md:text-lg tracking-widest uppercase font-light">{t.presentationPage.subtitle}</p>
                 </div>
             </div>
         </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6">
         
         {/* Story Section */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
            <div className="text-start">
                <h2 className="font-serif text-4xl md:text-5xl text-mhj-dark mb-8">{t.presentationPage.storyTitle}</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                    {t.presentationPage.storyContent}
                </p>
                <div className="h-1 w-20 bg-mhj-taupe"></div>
            </div>
            <div className="h-[500px] rounded-3xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1000&auto=format&fit=crop" 
                  alt="Our Story" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
            </div>
         </div>

         {/* Vision Section */}
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
             <div className="h-[500px] rounded-3xl overflow-hidden order-2 lg:order-1">
                <img 
                  src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?q=80&w=1000&auto=format&fit=crop" 
                  alt="Our Vision" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
            </div>
            <div className="text-start order-1 lg:order-2">
                <h2 className="font-serif text-4xl md:text-5xl text-mhj-dark mb-8">{t.presentationPage.visionTitle}</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                    {t.presentationPage.visionContent}
                </p>
                <div className="h-1 w-20 bg-mhj-taupe"></div>
            </div>
         </div>

         {/* Values Section */}
         <div className="mb-32 text-center">
            <h2 className="font-serif text-4xl md:text-5xl text-mhj-dark mb-16">{t.presentationPage.valuesTitle}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {t.presentationPage.values.map((value, idx) => (
                    <div key={idx} className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-md transition-shadow text-start border border-gray-100 group">
                        <div className="bg-mhj-beige w-12 h-12 rounded-full flex items-center justify-center mb-6 group-hover:bg-mhj-dark transition-colors">
                            <span className="text-mhj-dark font-serif text-xl group-hover:text-white">0{idx + 1}</span>
                        </div>
                        <h3 className="font-serif text-2xl text-mhj-dark mb-4">{value.title}</h3>
                        <p className="text-gray-500">{value.description}</p>
                    </div>
                ))}
            </div>
         </div>

      </div>

      {/* Reuse Contact Footer */}
      <Contact />
    </div>
  );
};

export default Presentation;