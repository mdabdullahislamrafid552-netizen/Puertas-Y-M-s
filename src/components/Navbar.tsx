import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    // Check initial scroll position
    handleScroll();
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.services'), path: '/servicios' },
    { name: t('nav.projects'), path: '/proyectos' },
    { name: t('nav.about'), path: '/nosotros' },
    { name: t('nav.contact'), path: '/contacto' },
  ];

  const isHome = location.pathname === '/';
  const textColor = 'text-primary';
  const logoColor = 'text-primary';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b bg-black ${
        isScrolled 
          ? 'py-4 border-white/10 shadow-sm' 
          : 'py-6 border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <img src="https://i.imgur.com/X9A0tWw.png" alt="Puertas Y Más" className="h-20 md:h-24 w-auto object-contain" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-xs tracking-[0.15em] uppercase font-medium transition-all duration-300 hover:text-white relative group ${
                  location.pathname === link.path ? 'text-white' : textColor
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-2 left-0 w-full h-[1px] bg-primary transform origin-left transition-transform duration-300 ${
                  location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}></span>
              </Link>
            ))}
            
            <button 
              onClick={toggleLanguage}
              className={`flex items-center gap-1.5 text-xs tracking-widest uppercase font-medium transition-colors hover:text-white ${textColor}`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{language === 'es' ? 'EN' : 'ES'}</span>
            </button>

            <a
              href="tel:7873415430"
              className="flex items-center gap-2 px-6 py-2.5 border border-primary text-primary hover:bg-primary hover:text-darker transition-all duration-300 text-xs tracking-widest uppercase font-medium"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>787-341-5430</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={toggleLanguage}
              className={`flex items-center gap-1.5 text-xs tracking-widest uppercase font-medium transition-colors ${textColor}`}
            >
              <Globe className="w-4 h-4" />
              <span>{language === 'es' ? 'EN' : 'ES'}</span>
            </button>
            <button
              className={`p-2 transition-colors ${textColor}`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <div 
        className={`md:hidden absolute top-full left-0 right-0 h-[100svh] bg-black/95 backdrop-blur-xl transition-all duration-500 ease-in-out z-40 ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 pb-20">
          {navLinks.map((link, index) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-2xl tracking-[0.2em] uppercase font-light transition-all duration-500 transform ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              } ${
                location.pathname === link.path
                  ? 'text-white'
                  : 'text-primary hover:text-white'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {link.name}
            </Link>
          ))}
          <div 
            className={`mt-8 transition-all duration-500 transform ${
              isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
            style={{ transitionDelay: `${navLinks.length * 100}ms` }}
          >
            <a
              href="tel:7873415430"
              className="flex items-center justify-center gap-3 border border-primary text-primary px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-primary hover:text-black transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>{t('nav.call')}</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
