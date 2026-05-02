import { MessageCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-x28-dark">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=2000"
          alt="Motorcycle Security"
          className="w-full h-full object-cover opacity-30 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-x28-dark via-x28-dark/80 to-transparent" />
      </div>

      <div className="section-padding relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 text-x28-electric font-bold mb-4 tracking-wider uppercase text-sm">
              <ShieldCheck size={20} />
              Distribuidor e Instalador Oficial X-28
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
              Protegé tu moto con <br />
              <span className="text-x28-electric">alarmas X-28</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed">
              Venta e instalación profesional en Chilecito, La Rioja. 
              La tecnología más avanzada para tu tranquilidad y la de tu vehículo.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/5491137738724?text=Hola,%20quiero%20consultar%20por%20la%20instalación%20de%20una%20alarma%20X-28"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp py-4 px-8 text-lg"
              >
                <MessageCircle size={24} />
                Consultar por WhatsApp
              </a>
              <a
                href="#catalog"
                className="flex items-center justify-center gap-2 text-white font-semibold hover:text-x28-electric transition-colors px-8 py-4 border border-white/20 rounded-lg hover:border-x28-electric"
              >
                Ver Catálogo
                <ArrowRight size={20} />
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {[
              { label: 'Instalación', value: 'Profesional' },
              { label: 'Servicio', value: 'Local' },
              { label: 'Garantía', value: 'Oficial' },
              { label: 'Atención', value: 'Personalizada' },
            ].map((stat) => (
              <div key={stat.label} className="border-l-2 border-x28-electric pl-4">
                <p className="text-gray-400 text-xs uppercase tracking-widest">{stat.label}</p>
                <p className="text-white font-bold">{stat.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
