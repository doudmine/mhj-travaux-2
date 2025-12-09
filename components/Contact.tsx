
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Section } from '../types';
import { useNavigate } from 'react-router-dom';

const Contact: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleFooterLink = (path: string) => {
      navigate(path);
      window.scrollTo(0, 0);
  };

  return (
    <section id={Section.CONTACT} className="bg-[#050505] text-white pt-24 pb-12 px-6 rounded-t-[3rem] mt-[-2rem] relative z-10">
      <div className="max-w-[1600px] mx-auto">
        
        {/* Top Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24 text-start">
          <div>
             <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight mb-12 whitespace-pre-line">
               {t.contact.title}
             </h2>
             <p className="text-gray-400 text-lg font-light max-w-md mb-12">
               {t.contact.subtitle}
             </p>

             <div className="space-y-8">
               <div>
                 <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-2">{t.contact.phoneLabel}</p>
                 <p className="text-xl font-serif text-start" dir="ltr">{t.company.phone}</p>
               </div>
               <div>
                 <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-2">{t.contact.addressLabel}</p>
                 <p className="text-xl font-serif">{t.company.address}</p>
                 <p className="text-sm text-gray-500 mt-1">{t.company.perimeter}</p>
               </div>
             </div>
          </div>

          {/* Form / Image Card */}
          <div className="relative rounded-3xl overflow-hidden min-h-[400px]">
             <img 
               src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?q=80&w=1000&auto=format&fit=crop" 
               alt="Contact" 
               className="absolute inset-0 w-full h-full object-cover opacity-60"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
             
             <div className="absolute bottom-0 left-0 w-full p-8 text-start">
               <h3 className="font-serif text-2xl mb-4">{t.contact.formTitle}</h3>
               <button 
                 onClick={() => handleFooterLink('/contact')}
                 className="w-full bg-white text-black py-4 rounded-full uppercase text-xs tracking-widest hover:bg-mhj-taupe hover:text-white transition-colors"
               >
                 {t.contact.sendButton}
               </button>
             </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-end">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12 md:mb-0 w-full text-start">
              <div>
                <h4 className="font-serif text-lg mb-4">{t.contact.footer.about}</h4>
                <ul className="space-y-2 text-xs text-gray-400 uppercase tracking-wider">
                  <li onClick={() => handleFooterLink('/story')} className="hover:text-white cursor-pointer transition-colors">{t.contact.footer.links.story}</li>
                  <li onClick={() => handleFooterLink('/contact')} className="hover:text-white cursor-pointer transition-colors">{t.contact.footer.links.locator}</li>
                  <li onClick={() => handleFooterLink('/presentation')} className="hover:text-white cursor-pointer transition-colors">{t.contact.footer.links.sustainability}</li>
                  <li onClick={() => handleFooterLink('/contact')} className="hover:text-white cursor-pointer transition-colors">{t.contact.footer.links.careers}</li>
                </ul>
              </div>
              <div>
                <h4 className="font-serif text-lg mb-4">{t.contact.footer.customerService}</h4>
                <ul className="space-y-2 text-xs text-gray-400 uppercase tracking-wider">
                  <li className="hover:text-white cursor-pointer transition-colors opacity-50 cursor-not-allowed">{t.contact.footer.links.prices}</li>
                  <li className="hover:text-white cursor-pointer transition-colors opacity-50 cursor-not-allowed">{t.contact.footer.links.shipping}</li>
                  <li className="hover:text-white cursor-pointer transition-colors opacity-50 cursor-not-allowed">{t.contact.footer.links.returns}</li>
                  <li className="hover:text-white cursor-pointer transition-colors opacity-50 cursor-not-allowed">{t.contact.footer.links.terms}</li>
                </ul>
              </div>
              <div>
                <h4 className="font-serif text-lg mb-4">{t.contact.footer.social}</h4>
                <ul className="space-y-2 text-xs text-gray-400 uppercase tracking-wider">
                  <li className="hover:text-white cursor-pointer transition-colors">Instagram</li>
                  <li className="hover:text-white cursor-pointer transition-colors">Facebook</li>
                  <li className="hover:text-white cursor-pointer transition-colors">LinkedIn</li>
                </ul>
              </div>
           </div>

           <div className="text-end w-full md:w-auto">
              <h1 className="font-serif text-[12vw] md:text-[8vw] leading-none text-white whitespace-nowrap select-none opacity-80">{t.company.name}</h1>
           </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
