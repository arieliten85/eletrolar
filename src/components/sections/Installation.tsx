import { Clock, MapPin, Calendar, MessageCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const InstallationSection = () => {
  return (
    <section id="installation" className="bg-white overflow-hidden">
      <div className="section-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-x28-dark mb-6">Instalación Profesional</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                No solo vendemos los productos, nos aseguramos de que queden instalados correctamente 
                para garantizar tu seguridad. Nuestro proceso es rápido, limpio y respeta la garantía de tu moto.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-x28-blue/10 text-x28-blue rounded-full flex items-center justify-center shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-x28-dark">Tiempo Estimado</h4>
                  <p className="text-gray-500 text-sm">1 a 2 horas aproximadamente.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-x28-blue/10 text-x28-blue rounded-full flex items-center justify-center shrink-0">
                  <Calendar size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-x28-dark">Turnos Rápidos</h4>
                  <p className="text-gray-500 text-sm">Coordinamos según tu disponibilidad.</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 italic text-gray-600">
              "Priorizamos un cableado prolijo y discreto, para que los componentes permanezcan invisibles ante intentos de robo."
            </div>

            <a
              href="https://wa.me/5491137738724?text=Hola,%20quiero%20agendar%20un%20turno%20para%20instalar%20una%20alarma"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full sm:w-auto px-10 py-4"
            >
              <MessageCircle size={24} />
              Agendar instalación
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative z-10">
              <img
                src="https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=1200"
                alt="Installation process"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-x28-blue/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-x28-blue/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-6 -right-6 bg-x28-dark text-white p-8 rounded-2xl shadow-xl z-20 hidden md:block">
              <p className="text-3xl font-black mb-1">100%</p>
              <p className="text-sm font-bold opacity-70">Satisfacción Garantizada</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
