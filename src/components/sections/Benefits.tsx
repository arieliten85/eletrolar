import { ShieldCheck, Truck, Zap, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Productos Originales',
    description: 'Somos distribuidores oficiales X-28. Solo componentes genuinos y con garantía.',
  },
  {
    icon: Zap,
    title: 'Instalación Profesional',
    description: 'Técnicos especializados con años de experiencia en sistemas de seguridad.',
  },
  {
    icon: Truck,
    title: 'Atención Rápida',
    description: 'Respondemos tus consultas al instante y coordinamos turnos rápidos para instalación.',
  },
  {
    icon: MapPin,
    title: 'Servicio Local',
    description: 'Estamos en Chilecito, cerca tuyo. Soporte post-venta y asesoramiento directo.',
  },
];

export const Benefits = () => {
  return (
    <section className="bg-white">
      <div className="section-padding">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-x28-dark mb-4">¿Por qué elegir Electrolar?</h2>
          <div className="w-20 h-1 bg-x28-blue mx-auto" />
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl border border-gray-100 hover:border-x28-blue/20 hover:shadow-xl hover:shadow-x28-blue/5 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-x28-blue/5 text-x28-blue rounded-xl flex items-center justify-center mb-6 group-hover:bg-x28-blue group-hover:text-white transition-colors duration-300">
                <benefit.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-x28-dark mb-3">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
