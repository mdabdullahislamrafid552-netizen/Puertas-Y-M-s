import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    servicio: '',
    mensaje: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Gracias por tu mensaje. Nos comunicaremos contigo pronto.');
    setFormData({ nombre: '', telefono: '', servicio: '', mensaje: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-white min-h-screen pb-32">
      {/* Header */}
      <div className="relative pt-40 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <span className="text-primary font-accent italic text-xl md:text-2xl mb-6 block">Hablemos</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-light text-gray-900 uppercase tracking-tight mb-8">
            Contacto
          </h1>
          <p className="text-xl text-gray-500 font-light max-w-2xl leading-relaxed">
            Estamos listos para materializar tu visión. Solicita una consulta y estimado sin compromiso.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="space-y-16">
              <div>
                <h3 className="text-xs tracking-widest uppercase text-gray-400 mb-4">Llámanos</h3>
                <a href="tel:7873415430" className="text-3xl font-heading font-light text-gray-900 hover:text-primary transition-colors">
                  787-341-5430
                </a>
              </div>
              
              <div>
                <h3 className="text-xs tracking-widest uppercase text-gray-400 mb-4">Escríbenos</h3>
                <a href="mailto:puertasymaspr@gmail.com" className="text-2xl font-heading font-light text-gray-900 hover:text-primary transition-colors">
                  puertasymaspr@gmail.com
                </a>
              </div>

              <div>
                <h3 className="text-xs tracking-widest uppercase text-gray-400 mb-4">WhatsApp</h3>
                <a href="https://wa.me/17873415430" target="_blank" rel="noopener noreferrer" className="text-2xl font-heading font-light text-gray-900 hover:text-primary transition-colors">
                  Mensaje Directo
                </a>
              </div>

              <div>
                <h3 className="text-xs tracking-widest uppercase text-gray-400 mb-4">Área de Servicio</h3>
                <p className="text-xl font-heading font-light text-gray-900">
                  Servicio a nivel isla completa<br />Puerto Rico
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="relative">
                <input
                  type="text"
                  id="nombre"
                  name="nombre"
                  required
                  value={formData.nombre}
                  onChange={handleChange}
                  className="peer w-full bg-transparent border-b border-gray-300 py-4 text-gray-900 text-lg font-light focus:outline-none focus:border-primary transition-colors placeholder-transparent"
                  placeholder="Nombre Completo"
                />
                <label 
                  htmlFor="nombre" 
                  className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-4 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-primary font-light"
                >
                  Nombre Completo
                </label>
              </div>

              <div className="relative">
                <input
                  type="tel"
                  id="telefono"
                  name="telefono"
                  required
                  value={formData.telefono}
                  onChange={handleChange}
                  className="peer w-full bg-transparent border-b border-gray-300 py-4 text-gray-900 text-lg font-light focus:outline-none focus:border-primary transition-colors placeholder-transparent"
                  placeholder="Teléfono"
                />
                <label 
                  htmlFor="telefono" 
                  className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-4 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-primary font-light"
                >
                  Teléfono
                </label>
              </div>

              <div className="relative">
                <select
                  id="servicio"
                  name="servicio"
                  required
                  value={formData.servicio}
                  onChange={handleChange}
                  className={`w-full bg-transparent border-b border-gray-300 py-4 text-lg font-light focus:outline-none focus:border-primary transition-colors appearance-none ${formData.servicio ? 'text-gray-900' : 'text-gray-500'}`}
                >
                  <option value="" disabled hidden>Selecciona un servicio</option>
                  <option value="Puertas de Garaje">Puertas de Garaje</option>
                  <option value="Puertas Pivot">Puertas Pivot</option>
                  <option value="Ventanas">Ventanas de Seguridad</option>
                  <option value="Cristales Templados">Cristales Templados</option>
                  <option value="Otro">Otro / Múltiples servicios</option>
                </select>
              </div>

              <div className="relative">
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={4}
                  value={formData.mensaje}
                  onChange={handleChange}
                  className="peer w-full bg-transparent border-b border-gray-300 py-4 text-gray-900 text-lg font-light focus:outline-none focus:border-primary transition-colors placeholder-transparent resize-none"
                  placeholder="Detalles del Proyecto"
                ></textarea>
                <label 
                  htmlFor="mensaje" 
                  className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all peer-placeholder-shown:text-lg peer-placeholder-shown:top-4 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-primary font-light"
                >
                  Detalles del Proyecto
                </label>
              </div>

              <button
                type="submit"
                className="group flex items-center gap-4 text-sm tracking-[0.2em] uppercase font-medium text-gray-900 hover:text-primary transition-colors pt-4"
              >
                Enviar Mensaje <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
