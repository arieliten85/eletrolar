import { Shield, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Footer = () => {
  return (
    <footer className="bg-x28-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlTTzYhGJmREBxB7FMi71FHe0jh9Cxt2ZREQ&s" 
                alt="Electrolar Logo" 
                className="h-12 w-auto object-contain rounded-lg shadow-sm"
                referrerPolicy="no-referrer"
              />
              <span className="font-extrabold text-2xl tracking-tight">
                ELECTRO<span className="text-x28-blue font-black">LAR</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed mb-6">
              Expertos en seguridad del automotor y motovehículos. 
              Distribuidor e instalador oficial X-28 en Chilecito, La Rioja.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Secciones</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-x28-electric transition-colors">Inicio</a></li>
              <li><a href="#catalog" className="hover:text-x28-electric transition-colors">Catálogo</a></li>
              <li><a href="#installation" className="hover:text-x28-electric transition-colors">Instalación</a></li>
              <li><a href="#contact" className="hover:text-x28-electric transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Legales</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li>Garantía de Productos</li>
              <li>Términos del Servicio</li>
              <li>Política de Privacidad</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} ELECTROLAR. Todos los derechos reservados.</p>
          <div className="flex items-center gap-2">
            Desarrollado para Electrolar - Chilecito
          </div>
        </div>
      </div>
    </footer>
  );
};

export const FloatingWhatsApp = () => {
  return (
    <motion.a
      href="https://wa.me/5491137738724"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-whatsapp text-white rounded-full shadow-2xl flex items-center justify-center transition-shadow hover:shadow-whatsapp/40"
    >
      <MessageCircle size={32} />
    </motion.a>
  );
};
