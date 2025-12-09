
import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Section, Language } from '../types';
import { useNavigate, useLocation } from 'react-router-dom';
import { IMAGES } from '../imageData';

const Header: React.FC = () => {
  const { t, language, setLanguage, isRTL } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavigation = (id: string) => {
    if (id === 'presentation-page') {
      navigate('/presentation');
      window.scrollTo(0, 0);
    } else if (id === 'services-page') {
      navigate('/services');
      window.scrollTo(0, 0);
    } else if (id === 'gallery-page') {
      navigate('/gallery');
      window.scrollTo(0, 0);
    } else if (id === 'contact-page') {
      navigate('/contact');
      window.scrollTo(0, 0);
    } else if (id === 'stats-page') {
      navigate('/stats');
      window.scrollTo(0, 0);
    } else {
      // It's a hash link or home
      if (location.pathname !== '/') {
        navigate('/', { state: { scrollTo: id } });
      } else {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else if (id === Section.HOME) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    }
    setMobileMenuOpen(false);
  };

  const languageLabels: Record<Language, string> = {
    en: 'English',
    fr: 'Français',
    ar: 'العربية',
    ber: 'ⵜⴰⵎⴰⵣⵉⵖⵜ'
  };

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    setLangDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 start-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-mhj-beige/95 backdrop-blur-sm py-4 shadow-sm' : 'bg-transparent py-6'
          }`}
      >
        <div className="max-w-[1920px] mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <div className="cursor-pointer z-50 flex items-center" onClick={() => handleNavigation(Section.HOME)}>
            {/* 
                REPLACE THE SRC BELOW WITH YOUR ACTUAL LOGO FILE PATH 
                Example: src="/assets/mhj-logo.png"
             */}
            <img
              src={IMAGES.logo}
              alt={t.company.name}
              className="h-10 md:h-12 w-auto object-contain"
            />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {/* Active Link Logic */}
            {[
              { label: t.nav.presentation, id: 'presentation-page', path: '/presentation' },
              { label: t.nav.services, id: 'services-page', path: '/services' },
              { label: t.nav.gallery, id: 'gallery-page', path: '/gallery' },
              { label: t.nav.stats, id: 'stats-page', path: '/stats' },
              { label: t.nav.contact, id: 'contact-page', path: '/contact' },
            ].map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavigation(item.id)}
                  className={`text-xs font-medium tracking-widest uppercase transition-colors ${isActive
                    ? 'text-mhj-taupe font-bold border-b-2 border-mhj-taupe pb-1'
                    : (scrolled ? 'text-mhj-dark hover:text-mhj-taupe' : 'text-mhj-dark hover:text-mhj-taupe')
                    }`}
                >
                  {item.label}
                </button>
              );
            })}

            {/* Language Dropdown */}
            <div className="relative ms-4" ref={dropdownRef}>
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className={`px-3 py-1 border rounded-full text-xs font-medium tracking-widest uppercase hover:bg-mhj-taupe hover:text-white transition-colors flex items-center gap-2 ${scrolled ? 'border-mhj-dark text-mhj-dark' : 'border-mhj-dark text-mhj-dark'
                  }`}
              >
                <span>{language === 'ar' ? 'AR' : language === 'ber' ? 'ⵣ' : language.toUpperCase()}</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-3 h-3 transition-transform ${langDropdownOpen ? 'rotate-180' : ''}`}>
                  <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                </svg>
              </button>

              {langDropdownOpen && (
                <div className={`absolute top-full mt-2 w-32 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden ${isRTL ? 'start-0' : 'end-0'}`}>
                  {Object.entries(languageLabels).map(([code, label]) => (
                    <button
                      key={code}
                      onClick={() => changeLanguage(code as Language)}
                      className={`w-full text-start px-4 py-2 text-xs hover:bg-mhj-beige transition-colors font-sans ${language === code ? 'font-bold text-mhj-taupe' : 'text-mhj-dark'}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden z-50 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className={`w-6 h-0.5 mb-1.5 transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2 bg-mhj-dark' : 'bg-mhj-dark'}`}></div>
            <div className={`w-6 h-0.5 mb-1.5 transition-all ${mobileMenuOpen ? 'opacity-0 bg-mhj-dark' : 'bg-mhj-dark'}`}></div>
            <div className={`w-6 h-0.5 transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2 bg-mhj-dark' : 'bg-mhj-dark'}`}></div>
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <div className={`fixed inset-0 bg-mhj-beige flex flex-col justify-center items-center gap-8 transition-transform duration-500 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : (isRTL ? '-translate-x-full' : 'translate-x-full')
        } z-40`}>
        {[
          { label: t.nav.home, id: Section.HOME, path: '/' },
          { label: t.nav.presentation, id: 'presentation-page', path: '/presentation' },
          { label: t.nav.services, id: 'services-page', path: '/services' },
          { label: t.nav.gallery, id: 'gallery-page', path: '/gallery' },
          { label: t.nav.stats, id: 'stats-page', path: '/stats' },
          { label: t.nav.contact, id: 'contact-page', path: '/contact' },
        ].map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              className={`text-2xl font-serif hover:text-mhj-taupe transition-colors ${isActive ? 'text-mhj-taupe font-bold italic' : 'text-mhj-dark'
                }`}
            >
              {item.label}
            </button>
          );
        })}

        <div className="mt-8 flex flex-col gap-4 items-center">
          <span className="text-xs uppercase tracking-widest text-gray-500">Select Language</span>
          <div className="flex gap-4">
            {Object.entries(languageLabels).map(([code, label]) => (
              <button
                key={code}
                onClick={() => changeLanguage(code as Language)}
                className={`px-4 py-2 border border-mhj-dark rounded-full text-sm font-sans ${language === code ? 'bg-mhj-dark text-white' : 'text-mhj-dark'}`}
              >
                {code === 'ar' ? 'عربي' : code === 'ber' ? 'ⵜⴰⵎⴰⵣⵉⵖⵜ' : code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
