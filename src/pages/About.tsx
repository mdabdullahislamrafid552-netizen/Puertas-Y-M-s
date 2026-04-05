import { motion } from 'motion/react';

export default function About() {
  const stats = [
    { value: '15+', label: 'Años de Experiencia' },
    { value: '100%', label: 'Garantía de Calidad' },
    { value: 'Isla', label: 'Cobertura Completa' },
    { value: '5k+', label: 'Proyectos Completados' },
  ];

  return (
    <div className="bg-white min-h-screen pb-32">
      {/* Header */}
      <div className="relative pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <span className="text-primary font-accent italic text-xl md:text-2xl mb-6 block">Nuestra Historia</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-light text-gray-900 uppercase tracking-tight mb-8">
            Nosotros
          </h1>
        </motion.div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <h2 className="text-3xl md:text-5xl font-heading font-light text-gray-900 leading-tight mb-10">
              Comprometidos con la <span className="font-accent italic text-primary">excelencia</span> en cada instalación.
            </h2>
            
            <div className="grid grid-cols-2 gap-x-8 gap-y-12 mt-16">
              {stats.map((stat, index) => (
                <div key={index} className="border-t border-gray-200 pt-6">
                  <div className="text-4xl font-heading font-light text-gray-900 mb-2">{stat.value}</div>
                  <div className="text-xs tracking-widest uppercase text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="aspect-[16/9] overflow-hidden mb-12 bg-gray-100">
              <img 
                src="https://instagram.fdac2-2.fna.fbcdn.net/v/t51.82787-15/544125101_18063103901359125_5735750811254487857_n.jpg?stp=dst-jpg_e15_tt6&_nc_cat=103&ig_cache_key=MzcxODI0MDc2MzAzNDU4ODU1NQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjcyMHgxMjgwLnNkci5DMyJ9&_nc_ohc=ICABlhh2ojEQ7kNvwHGmhm6&_nc_oc=Adoaz5maEFWLtflfuSO5mTSn2QErLRgFQGYKGX3sInw4V3miJTu1qIx18j8gCFvEgMY&_nc_ad=z-m&_nc_cid=1112&_nc_zt=23&_nc_ht=instagram.fdac2-2.fna&_nc_gid=NEWHjrMp8XesRGHksVgccw&_nc_ss=7a32e&oh=00_Af1-s88Dn9DykQsfuxuZViFArv2bDeOLr7_QU3A0--_27g&oe=69D7FE6F" 
                alt="Equipo de trabajo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
              />
            </div>
            
            <div className="space-y-8 text-lg text-gray-500 font-light leading-relaxed max-w-3xl">
              <p className="text-2xl text-gray-900 font-heading leading-relaxed">
                "Entendemos que tu hogar es tu inversión más importante. Por eso, no tomamos atajos. Utilizamos materiales de grado comercial diseñados para resistir el exigente clima tropical de nuestra isla."
              </p>
              <p>
                <strong>Puertas Y Más</strong> ofrece soluciones de alta calidad en puertas, ventanas y cristales en todo Puerto Rico, con un enfoque inquebrantable en durabilidad, seguridad y diseño.
              </p>
              <p>
                Nuestro equipo de instaladores profesionales cuenta con la experiencia necesaria para garantizar que cada pieza quede perfectamente ajustada, sellada y funcionando de manera óptima. Desde el primer contacto hasta la limpieza final, nuestro proceso está diseñado para brindarte tranquilidad absoluta.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
