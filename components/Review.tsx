import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Section } from '../types';

const Review: React.FC = () => {
  const { t } = useLanguage();
  const review = t.testimonial;

  return (
    <section id={Section.REVIEWS} className="py-24 px-6 bg-mhj-beige">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-3xl md:text-4xl mb-12">{t.reviews.title}</h2>
        
        <div className="bg-white p-12 rounded-[3rem] shadow-sm relative">
          <div className="absolute -top-6 start-1/2 transform -translate-x-1/2 rtl:translate-x-1/2 bg-mhj-dark text-white px-6 py-2 rounded-full text-xs uppercase tracking-widest">
            {t.reviews.featured}
          </div>
          
          <div className="flex justify-center gap-1 text-yellow-500 mb-6">
             {'★'.repeat(5)}
          </div>
          
          <h3 className="font-serif text-xl md:text-2xl italic leading-relaxed mb-8 text-mhj-dark/80">
            "{review.content}"
          </h3>
          
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-gray-200 rounded-full mb-3 overflow-hidden">
                <img src="https://picsum.photos/100/100?random=99" alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <p className="font-bold text-sm">{review.author}</p>
            <p className="text-xs text-gray-400 uppercase tracking-wider mt-1">{t.reviews.verified} {review.source}</p>
            <p className="text-xs text-gray-300 mt-1">{review.date}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-gray-100 text-xs text-gray-500 uppercase tracking-widest text-start md:text-center">
            <div>{t.reviews.metrics.quality}: 5.0</div>
            <div>{t.reviews.metrics.deadlines}: 5.0</div>
            <div>{t.reviews.metrics.cost}: 5.0</div>
            <div>{t.reviews.metrics.contact}: 5.0</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Review;