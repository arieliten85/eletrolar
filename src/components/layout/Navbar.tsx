import { Menu, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Inicio', href: '#' },
    { name: 'Productos', href: '#catalog' },
    { name: 'Instalación', href: '#installation' },
    { name: 'Contacto', href: '#contact' },
  ];

  return (
    <nav className="glass-nav fixed w-full z-50 backdrop-blur-md bg-white/80 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">

         
        <div className="flex items-center gap-3">
          <div className="px-3 py-1">

            <div className="flex flex-col items-center leading-none">
              <span className="font-black text-2xl md:text-3xl tracking-tight">
                <span className="text-x28-yellow drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
                  ELECTRO
                </span>
                <span className="text-x28-dark ml-1">
                  LAR
                </span>
              </span>

              <span className="text-[10px] tracking-widest text-gray-500 uppercase text-center mt-1">
                Seguridad Electrónica
              </span>
            </div>
          </div>

          {/* BY + LOGO */}
          <div className="flex items-center gap-1 text-xs text-gray-400 m-2">
            <span>by</span>
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlTTzYhGJmREBxB7FMi71FHe0jh9Cxt2ZREQ&s"
              alt="Electrolar Logo"
              className="h-6 w-auto object-contain opacity-80"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* 💻 Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-600 hover:text-x28-blue font-medium transition-all duration-300 hover:scale-105"
            >
              {link.name}
            </a>
          ))}

          <a
            href="https://wa.me/5491137738724"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp py-2 px-4 text-sm flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <MessageCircle size={18} />
            Contactar
          </a>
        </div>

        {/* 📱 Mobile Toggle */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* 📱 Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-lg font-medium text-gray-700 py-2 border-b border-gray-50 last:border-0"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}

              <a
                href="https://wa.me/5491137738724"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full flex items-center justify-center gap-2"
              >
                <MessageCircle size={20} />
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
