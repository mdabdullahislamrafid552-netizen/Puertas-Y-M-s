import { Link } from 'react-router-dom';
import { Instagram, Facebook } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-darker text-white pt-32 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 mb-24">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-block mb-8">
              <img src="https://i.imgur.com/X9A0tWw.png" alt="Puertas Y Más" className="h-16 w-auto object-contain" />
            </Link>
            <p className="text-gray-400 font-light leading-relaxed max-w-sm mb-10">
              Elevando el estándar de diseño y protección en cada hogar puertorriqueño. Instalación profesional a nivel isla.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-500 hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="font-heading text-sm tracking-[0.2em] uppercase text-gray-500 mb-8">Navegación</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/" className="text-gray-300 hover:text-primary transition-colors font-light tracking-wide">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/servicios" className="text-gray-300 hover:text-primary transition-colors font-light tracking-wide">
                  {t('nav.services')}
                </Link>
              </li>
              <li>
                <Link to="/proyectos" className="text-gray-300 hover:text-primary transition-colors font-light tracking-wide">
                  {t('nav.projects')}
                </Link>
              </li>
              <li>
                <Link to="/nosotros" className="text-gray-300 hover:text-primary transition-colors font-light tracking-wide">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="text-gray-300 hover:text-primary transition-colors font-light tracking-wide">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h3 className="font-heading text-sm tracking-[0.2em] uppercase text-gray-500 mb-8">{t('nav.contact')}</h3>
            <ul className="space-y-4 font-light text-gray-300">
              <li>
                <a href="tel:7873415430" className="hover:text-primary transition-colors">
                  787-341-5430
                </a>
              </li>
              <li>
                <a href="mailto:puertasymaspr@gmail.com" className="hover:text-primary transition-colors">
                  puertasymaspr@gmail.com
                </a>
              </li>
              <li className="pt-4 text-gray-500">
                Servicio a toda la isla<br />Puerto Rico
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Puertas Y Más. {t('footer.rights')}
          </p>
          <div className="flex gap-8 text-xs tracking-widest uppercase text-gray-600">
            <a href="#" className="hover:text-white transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-white transition-colors">{t('footer.terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
