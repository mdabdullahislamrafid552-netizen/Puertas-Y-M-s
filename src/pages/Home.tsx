import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const services = [
    {
      title: 'Puertas de Garaje',
      description: 'Sistemas heavy-duty con herrajes reforzados y motores de alta eficiencia. Diseñados para resistir y perdurar.',
      image: 'https://puertasymas.my.canva.site/_assets/media/ff63cea51a347c4abfb8ffd8bac6f301.jpg',
      link: '/servicios#garaje'
    },
    {
      title: 'Puertas Pivot',
      description: 'Diseño arquitectónico moderno con sistemas soft-closing de alta seguridad. Una declaración de estilo desde la entrada.',
      image: 'https://puertasymas.my.canva.site/_assets/media/93b10d800e06d19392fcd85b718d919c.jpg',
      link: '/servicios#pivot'
    },
    {
      title: 'Ventanas',
      description: 'Modelos projected, casement, sliding y fijas para máxima ventilación, seguridad y estética impecable.',
      image: 'https://puertasymas.my.canva.site/_assets/media/2aef9868e8c2a17c719084d9e70a1092.jpg',
      link: '/servicios#ventanas'
    },
    {
      title: 'Cristales Templados',
      description: 'Cristales 3/8 ideales para duchas y divisiones, con instalación segura y herrajes de acero inoxidable.',
      image: 'https://puertasymas.my.canva.site/_assets/media/bc752f9775f47ef97c3808bcb3770f55.jpg',
      link: '/servicios#cristales'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-[100svh] min-h-[800px] flex items-center overflow-hidden bg-black">
        <motion.div 
          style={{ y, opacity }}
          className="absolute inset-0 z-0 origin-top"
        >
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
            src="https://instagram.fdac2-1.fna.fbcdn.net/v/t51.82787-15/610895780_18076105520359125_3334180963305851754_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=104&ig_cache_key=MzgwNzk1MDg4ODk1OTQxMDQ2NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQwMi5zZHIuQzMifQ%3D%3D&_nc_ohc=KTbdk9yde_cQ7kNvwEPCJ0M&_nc_oc=Adq1Y0b1-vUzMJU-VmOEcKBBDeguV8m8Oy3cwEh4QInTCMyfzzN0404hmEdndBfIgBY&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=s5VAx2R8Mi9UWq031Jd5bQ&_nc_ss=7a32e&oh=00_Af3xrS6v762VaLMWZPBv-t_IvD7ItP5ul68w1yjKNkj4qQ&oe=69D8049F" 
            alt="Casa moderna con puertas y ventanas de seguridad" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            decoding="async"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>
        </motion.div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <span className="block text-primary font-accent italic text-xl md:text-3xl mb-6 tracking-wide">
              El Arte de las Entradas
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-[7rem] font-heading font-light text-white leading-[1.05] mb-8 uppercase tracking-tighter">
              Calidad & <br />
              <span className="font-medium">Seguridad</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-xl font-light tracking-wide leading-relaxed">
              Instalación profesional en todo Puerto Rico. Protege tu inversión con materiales duraderos y diseños elegantes.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <Link 
                to="/contacto" 
                className="group relative overflow-hidden bg-primary text-white px-10 py-5 text-sm tracking-[0.2em] uppercase font-medium w-full sm:w-auto text-center"
              >
                <span className="relative z-10 transition-colors duration-500 group-hover:text-black">Solicitar Estimado</span>
                <div className="absolute inset-0 bg-white transform scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100"></div>
              </Link>
              <a 
                href="tel:7873415430" 
                className="border border-white/30 hover:border-white text-white px-10 py-5 text-sm tracking-[0.2em] uppercase font-medium transition-all duration-500 w-full sm:w-auto text-center"
              >
                Llamar Ahora
              </a>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/50 text-xs tracking-widest uppercase">Descubrir</span>
          <div className="w-[1px] h-16 bg-white/20 overflow-hidden">
            <motion.div 
              animate={{ y: [0, 64, 0] }}
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              className="w-full h-1/2 bg-white"
            />
          </div>
        </motion.div>
      </section>

      {/* Intro Section */}
      <section className="py-32 md:py-48 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl md:text-5xl lg:text-6xl font-heading font-light text-gray-900 leading-[1.2] mb-12 tracking-tight"
          >
            Elevando el estándar de <span className="font-accent italic text-primary">diseño y protección</span> en cada hogar puertorriqueño.
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="w-24 h-[1px] bg-primary mx-auto origin-center"
          ></motion.div>
        </div>
      </section>

      {/* Services Editorial Layout */}
      <section className="bg-darker text-white py-32 md:py-48">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-8 border-b border-white/10 pb-10">
            <div>
              <span className="text-primary font-accent italic text-xl md:text-2xl mb-4 block">Nuestra Especialidad</span>
              <h2 className="text-5xl md:text-7xl font-heading font-light uppercase tracking-tight">Servicios</h2>
            </div>
            <Link to="/servicios" className="group flex items-center gap-4 text-sm tracking-widest uppercase hover:text-primary transition-colors pb-2">
              Ver todos <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="space-y-32 md:space-y-48">
            {services.map((service, index) => (
              <div key={index} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 lg:gap-24 items-center`}>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full lg:w-3/5 overflow-hidden group"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-white/5">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full lg:w-2/5"
                >
                  <span className="text-primary/60 font-mono text-sm tracking-widest mb-6 block">0{index + 1}</span>
                  <h3 className="text-4xl md:text-5xl font-heading font-light uppercase tracking-tight mb-8">{service.title}</h3>
                  <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed mb-12">{service.description}</p>
                  <Link 
                    to={service.link} 
                    className="inline-flex items-center gap-4 text-sm tracking-widest uppercase border-b border-primary/30 pb-3 hover:border-primary transition-colors group"
                  >
                    Explorar <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </Link>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits / Stats Section */}
      <section className="py-32 md:py-40 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {[
              { title: 'Materiales Premium', desc: 'Aluminio y cristales de grado comercial.' },
              { title: 'Instalación Experta', desc: 'Precisión milimétrica por profesionales.' },
              { title: 'Garantía Total', desc: 'Respaldo absoluto en cada proyecto.' }
            ].map((benefit, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="pt-12 md:pt-0 md:px-12 text-center first:pt-0 first:md:pl-0 last:md:pr-0"
              >
                <h4 className="text-3xl font-heading font-light text-gray-900 mb-6 tracking-tight">{benefit.title}</h4>
                <p className="text-gray-500 font-light text-lg">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-48 overflow-hidden bg-dark">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://instagram.fdac2-1.fna.fbcdn.net/v/t51.82787-15/612427692_18075895187359125_2424805386272259986_n.jpg?stp=dst-jpegr_e35_tt6&_nc_cat=109&ig_cache_key=MzgwNjI1NjM4MDY4OTMzMDM2OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTkyMC5oZHIuQzMifQ%3D%3D&_nc_ohc=yhu5buqb4ZIQ7kNvwFR9K33&_nc_oc=AdpK5kARFRwreTfwdstXMiS2Fqgbun0nQH5yRUuvwY6vQ0rLvmfcFTDBZoyf9vcRqps&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-1.fna&_nc_gid=s5VAx2R8Mi9UWq031Jd5bQ&_nc_ss=7a32e&oh=00_Af1sGopHoLQHGOYmt1WLQul7WST6DAZVyHDKuOR0YvflDA&oe=69D802C9" 
            alt="Textura" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-primary font-accent italic text-2xl md:text-3xl mb-8 block"
          >
            Comienza tu Proyecto
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-light text-white uppercase tracking-tighter mb-16 leading-[1.1]"
          >
            Transforma tu <br />Espacio Hoy
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link 
              to="/contacto" 
              className="inline-block bg-white hover:bg-primary text-gray-900 hover:text-white px-14 py-6 text-sm tracking-[0.2em] uppercase font-medium transition-all duration-500"
            >
              Contactar a un Experto
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
