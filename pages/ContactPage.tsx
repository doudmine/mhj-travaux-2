
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Contact from '../components/Contact';

const ContactPage: React.FC = () => {
  const { t, isRTL } = useLanguage();

  return (
    <div className="pt-20 bg-mhj-beige min-h-screen">
      {/* Hero */}
      <div className="relative h-[50vh] w-full px-6 mb-20">
         <div className="w-full h-full rounded-[3rem] overflow-hidden relative">
             <img 
               src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop" 
               alt="Contact Hero" 
               className="w-full h-full object-cover"
             />
             <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
                <h1 className="font-serif text-5xl md:text-7xl mb-4">{t.contactPage.heroTitle}</h1>
                <p className="text-sm md:text-lg tracking-widest uppercase font-light">{t.contactPage.heroSubtitle}</p>
             </div>
         </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 mb-32">
         
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info Side */}
            <div className="flex flex-col justify-center text-start">
               <div className="mb-12">
                  <span className="text-xs uppercase tracking-widest text-gray-500 mb-4 block">{t.contactPage.infoTitle}</span>
                  <h2 className="font-serif text-4xl text-mhj-dark mb-8 whitespace-pre-line">{t.company.description}</h2>
               </div>
               
               <div className="space-y-8">
                  <div className="bg-white p-8 rounded-3xl border border-gray-100">
                     <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">{t.contact.addressLabel}</p>
                     <p className="text-xl font-serif text-mhj-dark">{t.company.address}</p>
                     <p className="text-sm text-mhj-taupe mt-1">{t.company.perimeter}</p>
                  </div>

                  <div className="bg-white p-8 rounded-3xl border border-gray-100">
                     <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">{t.contact.phoneLabel}</p>
                     <p className="text-2xl font-serif text-mhj-dark" dir="ltr">{t.company.phone}</p>
                  </div>

                  <div className="bg-white p-8 rounded-3xl border border-gray-100">
                     <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Email</p>
                     <p className="text-xl font-serif text-mhj-dark">{t.company.email}</p>
                  </div>
               </div>
            </div>

            {/* Form Side */}
            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-gray-100">
               <h2 className="font-serif text-3xl text-mhj-dark mb-8 text-start">{t.contactPage.formTitle}</h2>
               <form className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 text-start">{t.contactPage.labels.name}</label>
                        <input 
                           type="text" 
                           placeholder={t.contactPage.placeholders.name}
                           className="w-full bg-mhj-beige border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-mhj-taupe outline-none transition-all"
                        />
                     </div>
                     <div>
                        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 text-start">{t.contactPage.labels.email}</label>
                        <input 
                           type="email" 
                           placeholder={t.contactPage.placeholders.email}
                           className="w-full bg-mhj-beige border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-mhj-taupe outline-none transition-all"
                        />
                     </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 text-start">{t.contactPage.labels.phone}</label>
                        <input 
                           type="tel" 
                           placeholder={t.contactPage.placeholders.phone}
                           className="w-full bg-mhj-beige border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-mhj-taupe outline-none transition-all"
                        />
                     </div>
                     <div>
                        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 text-start">{t.contactPage.labels.subject}</label>
                        <input 
                           type="text" 
                           placeholder={t.contactPage.placeholders.subject}
                           className="w-full bg-mhj-beige border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-mhj-taupe outline-none transition-all"
                        />
                     </div>
                  </div>

                  <div>
                     <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 text-start">{t.contactPage.labels.message}</label>
                     <textarea 
                        rows={6}
                        placeholder={t.contactPage.placeholders.message}
                        className="w-full bg-mhj-beige border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-mhj-taupe outline-none transition-all resize-none"
                     ></textarea>
                  </div>

                  <button className="bg-mhj-dark text-white py-4 rounded-xl uppercase text-xs tracking-widest hover:bg-mhj-taupe transition-colors mt-4">
                     {t.contactPage.submit}
                  </button>
               </form>
            </div>
         </div>

         {/* Map Placeholder */}
         <div className="mt-20 rounded-[3rem] overflow-hidden h-[400px] relative bg-gray-200 group">
            <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3441.304623635477!2d-9.5526!3d30.3986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDIzJzU1LjAiTiA5wrAzMycwOS40Ilc!5e0!3m2!1sen!2sma!4v1620000000000!5m2!1sen!2sma" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen={true} 
               loading="lazy"
               className="grayscale group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
            <div className="absolute bottom-8 start-8 bg-white p-6 rounded-2xl shadow-lg">
               <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">{t.contactPage.visitUs}</p>
               <p className="font-serif text-lg text-mhj-dark">Agadir, Morocco</p>
            </div>
         </div>

      </div>

      <Contact />
    </div>
  );
};

export default ContactPage;
