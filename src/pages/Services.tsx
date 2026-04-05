import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: 'garaje',
      title: 'Puertas de Garaje',
      subtitle: 'Resistencia & Elegancia',
      description: 'Nuestras puertas de garaje están diseñadas para resistir el clima de Puerto Rico, ofreciendo seguridad inigualable y un funcionamiento suave. Combinamos ingeniería robusta con acabados premium.',
      features: [
        'Material heavy-duty de alta resistencia',
        'Herrajes reforzados para mayor durabilidad',
        'Motores ultra silenciosos y eficientes',
        'Garantía extendida en piezas y labor'
      ],
      images: [
        'https://puertasymas.my.canva.site/_assets/media/ff63cea51a347c4abfb8ffd8bac6f301.jpg',
        'https://puertasymas.my.canva.site/_assets/media/5c002f5edb21097cbddec7751e07efb3.jpg'
      ]
    },
    {
      id: 'pivot',
      title: 'Puertas Pivot',
      subtitle: 'Declaración Arquitectónica',
      description: 'Haz una declaración de estilo desde la entrada. Las puertas pivot ofrecen un diseño arquitectónico moderno sin comprometer la seguridad. Movimiento fluido para dimensiones extraordinarias.',
      features: [
        'Diseño moderno y minimalista',
        'Sistema soft-closing integrado',
        'Máxima seguridad con cerraduras multipunto',
        'Cristales de seguridad y acabados custom'
      ],
      images: [
        'https://puertasymas.my.canva.site/_assets/media/93b10d800e06d19392fcd85b718d919c.jpg',
        'https://puertasymas.my.canva.site/_assets/media/8ab44d27fcc8255a792411c43d8e386c.jpg'
      ]
    },
    {
      id: 'ventanas',
      title: 'Ventanas de Seguridad',
      subtitle: 'Luz & Protección',
      description: 'Ventanas fabricadas a la medida que combinan ventilación óptima, protección contra impactos y estética elegante. Diseñadas para integrarse perfectamente a la arquitectura de tu hogar.',
      features: [
        'Modelos Projected, Casement y Sliding',
        'Ventanas Fijas panorámicas',
        'Aluminio extruido de grado comercial',
        'Sellado hermético contra filtraciones'
      ],
      images: [
        'https://puertasymas.my.canva.site/_assets/media/2aef9868e8c2a17c719084d9e70a1092.jpg',
        'https://puertasymas.my.canva.site/_assets/media/3c63d085129043643ec7cd46a1b56d3a.jpg'
      ]
    },
    {
      id: 'cristales',
      title: 'Cristales Templados',
      subtitle: 'Transparencia Absoluta',
      description: 'Especialistas en puertas y divisiones para duchas utilizando cristal templado de alta seguridad y herrajes de acero inoxidable. Minimalismo que transforma tu baño en un spa.',
      features: [
        'Cristal templado de seguridad 3/8"',
        'Medidas estándar y custom disponibles',
        'Instalación frameless (sin marcos)',
        'Herrajes resistentes a la corrosión'
      ],
      images: [
        'https://puertasymas.my.canva.site/_assets/media/bc752f9775f47ef97c3808bcb3770f55.jpg',
        'https://puertasymas.my.canva.site/_assets/media/84fe1e718aa9371ec8eef36464c5c947.jpg'
      ]
    }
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
          <span className="text-primary font-accent italic text-xl md:text-2xl mb-6 block">Nuestra Colección</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-light text-gray-900 uppercase tracking-tight mb-8">
            Servicios
          </h1>
          <p className="text-xl text-gray-500 font-light max-w-2xl leading-relaxed">
            Soluciones a la medida con materiales de primera calidad y mano de obra experta. Elevando cada detalle de tu propiedad.
          </p>
        </motion.div>
      </div>

      {/* Services List */}
      <div className="mt-10">
        {services.map((service, index) => (
          <section key={service.id} id={service.id} className={`scroll-mt-32 py-24 ${index % 2 === 1 ? 'bg-gray-50' : 'bg-white'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 lg:gap-24 items-center`}>
                
                {/* Content */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className="w-full lg:w-1/2"
                >
                  <span className="text-primary font-accent italic text-xl mb-4 block">{service.subtitle}</span>
                  <h2 className="text-4xl md:text-5xl font-heading font-light uppercase tracking-wide text-gray-900 mb-8">{service.title}</h2>
                  <p className="text-lg text-gray-500 font-light leading-relaxed mb-10">{service.description}</p>
                  
                  <div className="mb-12">
                    <div className="h-[1px] w-full bg-gray-200 mb-8"></div>
                    <ul className="space-y-4">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start gap-4 text-gray-600 font-light">
                          <span className="text-primary text-sm mt-1">0{fIndex + 1}</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="h-[1px] w-full bg-gray-200 mt-8"></div>
                  </div>
                  
                  <a 
                    href="tel:7873415430" 
                    className="inline-flex items-center gap-4 text-sm tracking-[0.2em] uppercase font-medium text-gray-900 hover:text-primary transition-colors group"
                  >
                    Solicitar Cotización <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </a>
                </motion.div>

                {/* Images */}
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1 }}
                  className="w-full lg:w-1/2 relative"
                >
                  <div className="grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-7 aspect-[3/4] overflow-hidden bg-gray-100">
                      <img 
                        src={service.images[0]} 
                        alt={`${service.title} detalle`} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1.5s] ease-out"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="col-span-5 aspect-[4/5] overflow-hidden -ml-8 md:-ml-12 mt-20 relative z-10 shadow-2xl bg-gray-100">
                      <img 
                        src={service.images[1]} 
                        alt={`${service.title} ambiente`} 
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-[1.5s] ease-out"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </motion.div>

              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
